import { IconBox, IconFile, IconBan, } from "@tabler/icons-react"
import {
    Card,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { cn } from "cn";
import type { Product } from "./productsTable";

function ProductsCardSection({ additionalProducts = [] }: { additionalProducts?: Product[] }) {
    const CardData =
        [{
            Text: "All products",
            Number: 25 + additionalProducts.length,
            icon: (<IconBox />),
            class: "bg-clay-ring/70 text-charcoal"
        }, {
            Text: "Published",
            Number: 20 + additionalProducts.filter((product) => product.status === "Published").length,
            icon: (<IconBox />),
            class: "bg-green-400/15 text-green-400"
        }, {
            Text: "Drafts",
            Number: 4 + additionalProducts.filter((product) => product.status === "Draft").length,
            icon: (<IconFile />),
            class: "bg-clay-ring/70 text-charcoal"
        }, {
            Text: "Unavailability",
            Number: 1 + additionalProducts.filter((product) => product.availability === "Out of stock").length,
            icon: (<IconBan />),
            class: "bg-red-700/20 text-red-700"
        },]

    return (<>   <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
        {CardData.map((card, index) => (

            <Card key={index} className="bg-warm-white @container/card ring-2 ring-clay-ring ">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className={cn("p-3 flex  justify-center items-center bg-clay-ring/70  text-3xl rounded-[50%]", card.class)}>
                            {card.icon}
                        </div>
                        <div className="flex flex-col">
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {card.Number}
                            </CardTitle>
                            <CardTitle>{card.Text}</CardTitle>
                        </div>
                    </div>
                </CardHeader>
            </Card>
        ))
        }
    </div></>);
}

export default ProductsCardSection;