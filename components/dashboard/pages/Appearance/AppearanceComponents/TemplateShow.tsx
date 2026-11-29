import { Button } from "@/components/ui/button";
import {
    Card,
    CardHeader,
    CardContent
} from "@/components/ui/card"
import { sunglasses, clothes, vase } from "@/public/products";
import Image from "next/image";

function TemplateShow() {
    const quickAction = [
        { Image: sunglasses, text: { catagory: "Minimal Classic", number: 12 } },
        { Image: clothes, text: { catagory: "Elegant Style", number: 12 } },
        { Image: vase, text: { catagory: "Modern Store", number: 12 } },
        { Image: vase, text: { catagory: "Modern Store", number: 12 } },
    ];
    return (<>

        <Card className="w-full min-w-0 ring-0  bg-warm-white">
            <CardContent className="px-0.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                    {quickAction.map((catagory, index) => (
                        <Card key={index} className="overflow-hidden ring-clay-ring bg-warm-white shrink-0 flex-col flex gap-0 h-full p-4">
                            <div className="relative w-full aspect-4/3 overflow-hidden rounded-2xl">
                                <Image
                                    src={catagory.Image}
                                    alt={catagory.text.catagory}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 33vw"
                                    className="object-fill"
                                />
                            </div>
                            <CardContent className="w-full px-0 pt-3" >
                                <CardHeader className="flex px-0  h-full  items-center justify-between w-full ">
                                    <span className="text-2xl font-bold">
                                        {catagory.text.catagory}
                                    </span>
                                    <Button variant="clayRing" className="text-left px-9 ring-1 rounded-full">Selecte</Button >
                                </CardHeader>
                            </CardContent>

                        </Card>
                    ))}
                </div>
            </CardContent>
        </Card>
    </>);
}

export default TemplateShow;