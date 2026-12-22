import Image from "next/image";


function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
  <div className="font-medium font-ssh w-full h-full flex flex-row items-center gap-5 justify-center">
    <Image
                  src="/PetalIconSmall.svg"
                  alt="Decorative Icon"
                  width={16}
                  height={16}
                  className="animate-spin"
                />
    Loading ...
  </div>)
}

export default Loading;