const request = require('request-promise')
const PromiseThrottle = require('promise-throttle')
const redis = require('./redis/redisHelper')
const ddb = require('./dynamoDb/dynamoDbHelper')
const { compressHtml, decompressHtml } = require('./compressHtml')
const cheerioModule = require('cheerio')
const { getUrl } = require('./crawlUrl')

const promiseThrottle = new PromiseThrottle({
  requestsPerSecond: 1 / 3, // max requests per second
  promiseImplementation: Promise, // the Promise library you are using
})

const defaultOptions = {
  useCache: true,
}

const notFoundError = (relLink) =>
  Object.assign(new Error(`${relLink} not found on MAL`), { statusCode: 404 })

async function scrapeMalPage(relLink) {
  if (await redis.isMalNotFound(relLink)) {
    throw notFoundError(relLink)
  }

  const url = new URL(relLink, getUrl()).href
  try {
    const fullBody = await promiseThrottle.add(request.bind(this, url))
    return cheerioModule.load(fullBody)('#contentWrapper').html()
  } catch (e) {
    if (e.statusCode === 404) {
      await redis.setMalNotFound(relLink)
    }
    throw e
  }
}

async function getMalPage(relLink, options) {
  const { useCache } = { ...defaultOptions, ...options }

  let body
  if (!useCache) {
    body = await scrapeMalPage(relLink)
  } else {
    // Try to load from Redis, then DynamoDB, then scrape
    const redisCacheResponse = await redis.getMalCachePath(relLink)
    if (redisCacheResponse != null) {
      body = await decompressHtml(redisCacheResponse)
      console.log(`${relLink} loaded from Redis`)
    } else {
      const ddbCacheResponse = await ddb.getMalCachePath(relLink)

      if (ddbCacheResponse?.Item != null) {
        body = await decompressHtml(ddbCacheResponse.Item.page.S)
        console.log(`${relLink} loaded from DynamoDB`)

        // Add to Redis cache
        await redis.setMalCachePath(relLink, ddbCacheResponse.Item.page.S)
      } else {
        body = await scrapeMalPage(relLink)

        // put in data stores
        const compressedBody = await compressHtml(body)
        await Promise.allSettled([
          ddb.setMalCachePath(relLink, compressedBody),
          redis.setMalCachePath(relLink, compressedBody),
        ])
      }
    }
  }

  return body
}

module.exports = getMalPage
