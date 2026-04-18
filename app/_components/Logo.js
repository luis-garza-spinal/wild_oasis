import Link from "next/link";
import Image from "next/image";
import logo from '@/public/logo.png'


// image automatically serves image in correct formats
// Prevents alyout shifts it forces us to set width and height
// Automatically lazy loading
// when using an imported asset we can set quality property to Image component
// this can help us to reduce image size (KB)
export default function Logo(){
    return (
        <Link href="/" className="flex items-center gap-2 z-10">
            <Image src={logo} quality={90} height="60" width="60" alt="The Wild Oasis Logo"/>
            <span className="text-x1 fon-semibold text-primary-100">
                The Wild Oasis
            </span>
        </Link>
    )
}