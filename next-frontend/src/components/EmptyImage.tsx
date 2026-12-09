import ImageIcon from 'icons/image.svg'
import Image from 'next/image'

type EmptyImageProps = React.HTMLAttributes<HTMLDivElement> & {
  imageWidth?: string
}

const EmptyImage = ({ imageWidth = 'w-1/2', className, ...rest }: EmptyImageProps) => {
  return (
    <div className={`h-full w-full border border-gray-400 ${className}`} {...rest}>
      <div className={`${imageWidth ?? ''} relative mx-auto h-full transition-all`}>
        <Image src={ImageIcon} fill alt="" />
      </div>
    </div>
  )
}

export default EmptyImage
