import { IconTrendingDown, IconTrendingUp, IconShoppingBag, IconEye, IconBrandWhatsapp, IconCategoryPlus } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import {
    Card,
    CardAction,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function SectionCards() {
    return (
        <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
            <Card className="bg-warm-white @container/card ring-2 ring-clay-ring ">
                <CardHeader>
                    <CardDescription>Total Products</CardDescription>
                    <div className="flex items-center gap-4">
                        <div className="p-3 flex justify-center items-center bg-clay text-3xl rounded-[50%] text-sand">
                            <IconShoppingBag />
                        </div>
                        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                            1,250
                        </CardTitle>
                    </div>
                    <CardAction>
                        <Badge variant="outline">
                            <IconTrendingUp />
                            +12.5%
                        </Badge>
                    </CardAction>
                </CardHeader>

            </Card>
            <Card className="bg-warm-white @container/card ring-2 ring-clay-ring ">
                <CardHeader>
                    <CardDescription>Catalogue Viewe</CardDescription>
                    <div className="flex items-center gap-4">
                        <div className="p-3 flex justify-center items-center bg-clay text-3xl rounded-[50%] text-sand">
                            <IconEye />
                        </div>
                        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                            1,250
                        </CardTitle>
                    </div>
                    <CardAction>
                        <Badge variant="outline">
                            <IconTrendingDown />
                            -20%
                        </Badge>
                    </CardAction>
                </CardHeader>

            </Card>
            <Card className="bg-warm-white @container/card ring-2 ring-clay-ring ">
                <CardHeader>
                    <CardDescription>Whatsapp Enquiry</CardDescription>
                    <div className="flex items-center gap-4">
                        <div className="p-3 flex justify-center items-center bg-clay text-3xl rounded-[50%] text-sand">
                            <IconBrandWhatsapp />
                        </div>
                        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                            1,250
                        </CardTitle>
                    </div>
                    <CardAction>
                        <Badge variant="outline">
                            <IconTrendingUp />
                            +12.5%
                        </Badge>
                    </CardAction>
                </CardHeader>

            </Card>
            <Card className="bg-warm-white @container/card ring-2 ring-clay-ring ">
                <CardHeader>
                    <CardDescription>Category</CardDescription>
                    <div className="flex items-center gap-4">
                        <div className="p-3 flex justify-center items-center bg-clay text-3xl rounded-[50%] text-sand">
                            <IconCategoryPlus />
                        </div>
                        <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                            1,250
                        </CardTitle>
                    </div>
                    <CardAction>
                        <Badge variant="outline">
                            <IconTrendingUp />
                            +4.5%
                        </Badge>
                    </CardAction>
                </CardHeader>

            </Card>
        </div>
    )
}
