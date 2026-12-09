import EmptyImage from 'components/EmptyImage'
import useCheckMobile from 'hooks/useCheckMobile'
import { isEmpty } from 'lodash'
import Image, { ImageProps } from 'next/image'

type EntryImageProps = ImageProps

const EntryImage = ({ src, alt = '', className, ...rest }: EntryImageProps) => {
  const isMobile = useCheckMobile()
  const decodedSrc = typeof src === 'string' && !src.includes('://') ? decodeURIComponent(src) : src

  return (
    <div className={`relative aspect-[225/350] w-full overflow-hidden rounded-md ${className}`}>
      {!isEmpty(src) ? (
        <Image
          className={`object-cover ${!isMobile ? 'transition group-hover:scale-110' : ''}`}
          src={decodedSrc}
          alt={alt}
          fill
          {...rest}
        />
      ) : (
        <EmptyImage
          className={`rounded-md`}
          imageWidth={isMobile ? undefined : 'w-1/2 group-hover:w-[55%]'}
        />
      )}
    </div>
  )
}
export default EntryImage
