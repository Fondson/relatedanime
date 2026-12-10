const MAX_TRIES_WHEN_MAL_REFUSES = 5

const isMalRefusal = (e) => e.statusCode === 429 || e.statusCode === 403

async function retryWhenMalRefuses(request) {
  for (let tries = 1; ; tries++) {
    try {
      return await request()
    } catch (e) {
      if (!isMalRefusal(e) || tries >= MAX_TRIES_WHEN_MAL_REFUSES) throw e
      console.log(
        `MyAnimeList refused a request with ${e.statusCode}, try ${tries} of ${MAX_TRIES_WHEN_MAL_REFUSES}`,
      )
    }
  }
}

module.exports = { retryWhenMalRefuses, isMalRefusal }
