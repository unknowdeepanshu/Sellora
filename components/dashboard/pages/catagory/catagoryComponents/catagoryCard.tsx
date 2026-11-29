import {
    Card,
    CardHeader,
    CardContent
} from "@/components/ui/card"
import { sunglasses, clothes, vase } from "@/public/products";
import {
    IconPlus,
    IconArrowNarrowRight,
    IconDots
} from "@tabler/icons-react";
import Image from "next/image";

const quickAction = [
    { Image: sunglasses, text: { catagory: "Accessories", number: 12 } },
    { Image: clothes, text: { catagory: "Fashion", number: 12 } },
    { Image: vase, text: { catagory: "Homemade", number: 12 } },
];
function CatagoryCard({ action }: { action: () => void }) {
    return (<>

        <Card className="w-full min-w-0 ring-0  bg-warm-white">
            <CardContent className="px-0.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Card
                        onClick={action}
                        className="overflow-hidden  cursor-pointer  flex justify-center ring-2 bg-warm-white items-center ring-clay-ring">
                        <CardHeader className="flex w-full flex-col items-center gap-3  text-black">
                            <IconPlus size={40} />
                            <span className="w-fit text-center text-2xl font-bold">Add New Product</span>
                            <p>
                                Create a new Category
                                for your products</p>

                        </CardHeader>
                    </Card>
                    {quickAction.map((catagory, index) => (
                        <Card key={index} className="overflow-hidden relative shrink-0 flex-col  flex gap-0  p-4 has-[>img:first-child]:pt-4 ">
                            <Image src={catagory.Image} alt={catagory.text.catagory} className="size-80 w-full rounded-2xl" />
                            <CardContent className="w-full px-1" >
                                <CardHeader className="flex  h-full justify-between mt-3 w-full ">
                                    <div className="flex flex-col">
                                        <span className="text-2xl font-bold">
                                            {catagory.text.catagory}
                                        </span>
                                        <span className="text-left">{catagory.text.number} Products</span>
                                    </div>
                                    <div className="p-3 flex justify-center items-center bg-clay text-3xl rounded-[50%] text-sand">
                                        <IconArrowNarrowRight />
                                    </div>
                                </CardHeader>
                            </CardContent>
                            <div className="flex absolute right-4 top-4 hover:bg-white rounded-full p-2 flex-col justify-between items-center gap-3 w-fit">
                                <span><IconDots /></span>
                            </div>
                        </Card>
                    ))}
                </div>
            </CardContent>
        </Card>
    </>);
}

export default CatagoryCard;