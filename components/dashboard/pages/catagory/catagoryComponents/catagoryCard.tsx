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
                        className="overflow-hidden h-70 cursor-pointer  flex justify-center ring-2 bg-warm-white items-center ring-clay-ring">
                        <CardHeader className="flex w-full flex-col items-center gap-3  text-black">
                            <IconPlus size={40} />
                            <span className="w-fit text-center text-2xl font-bold">Add New Product</span>
                            <p>
                                Create a new Category
                                for your products</p>

                        </CardHeader>
                    </Card>
                    {quickAction.map((catagory, index) => (
                        <Card key={index} className="overflow-hidden shrink-0 flex-row flex gap-0 h-70 p-4 has-[>img:first-child]:pt-4 ">
                            <Image src={catagory.Image} alt={catagory.text.catagory} className="size-80 h-full rounded-2xl" />
                            <CardContent className="w-full px-1" >
                                <CardHeader className="flex  h-full flex-col justify-center w-full ">
                                    <span className="text-2xl font-bold">
                                        {catagory.text.catagory}
                                    </span>
                                    <span className="text-left">{catagory.text.number} Products</span>
                                </CardHeader>
                            </CardContent>
                            <div className="flex flex-col justify-between items-center gap-3 w-fit">
                                <span><IconDots /></span>
                                <div className="p-3 flex justify-center items-center bg-clay text-3xl rounded-[50%] text-sand">
                                    <IconArrowNarrowRight />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </CardContent>
        </Card>
    </>);
}

export default CatagoryCard;