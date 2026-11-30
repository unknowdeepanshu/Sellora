"use client"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { GoldNecklace, sunglasses, vase, clothes, leather } from "@/public/products"
import { MoreHorizontal } from "lucide-react"
import Image, { type StaticImageData } from "next/image"
import { Field } from "@/components/ui/field"
export type Product = {
    id: number
    image?: string | StaticImageData
    name: string
    category: string
    price: number
    description?: string
    originalPrice?: number
    variants?: { name: string; options: string[] }[]
    availability: "In stock" | "Low stock" | "Out of stock"
    status: "Published" | "Draft" | "UnPublished"
    updated: string
}

const products: Product[] = [
    {
        id: 1,
        image: clothes,
        name: "Oversized T-Shirt",
        category: "Men's Clothing",
        price: 64.99,
        availability: "In stock",
        status: "Published",
        updated: "Nov 25, 2026",
    },
    {
        id: 2,
        image: GoldNecklace,
        name: "Gold Necklace",
        category: " Jewellery",
        price: 18.5,
        availability: "Low stock",
        status: "Published",
        updated: "Nov 24, 2026",
    },
    {
        id: 3,
        image: sunglasses,
        name: "Classic Sunglassses",
        category: "Accessories",
        price: 29,
        availability: "In stock",
        status: "Draft",
        updated: "Nov 22, 2026",
    },
    {
        id: 4,
        image: vase,
        name: "Ceramic Vase",
        category: "Home Decore",
        price: 89.95,
        availability: "Out of stock",
        status: "UnPublished",
        updated: "Nov 20, 2026",
    },
    {
        id: 5,
        image: leather,
        name: "Leather Handbag",
        category: "Accessories",
        price: 24,
        availability: "In stock",
        status: "Published",
        updated: "Nov 18, 2026",
    },
]

const availabilityStyles: Record<Product["availability"], string> = {
    "In stock": "bg-emerald-50 text-emerald-700",
    "Low stock": "bg-amber-50 text-amber-700",
    "Out of stock": "bg-red-50 text-red-700",
}

const statusStyles: Record<Product["status"], string> = {
    Published: "bg-emerald-50 text-emerald-700",
    Draft: "bg-amber-50 text-amber-700",
    UnPublished: "bg-red-50 text-red-700",
}

export function DataTable({ additionalProducts = [] }: { additionalProducts?: Product[] }) {
    const allProducts = [...products, ...additionalProducts]

    return (<>
        <div className="flex gap-2 mb-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between w-full">

                <InputInline />
                <div className="flex gap-2 flex-col sm:flex-row">
                    <Select >
                        <SelectTrigger
                            className="flex w-40 bg-white  **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden rounded-full"
                            size="sm"
                            aria-label="Select a value"
                        >
                            <SelectValue placeholder="All catgories" className="text-black" />
                        </SelectTrigger>
                        <SelectContent >
                            <SelectItem value="All catgories" className="rounded-full">
                                All catgories
                            </SelectItem>
                            <SelectItem value="Accessories" className="rounded-full">
                                Accessories
                            </SelectItem>
                            <SelectItem value="Accessories" className="rounded-full">
                                Accessories
                            </SelectItem>
                        </SelectContent>
                    </Select>
                    <Select
                    >
                        <SelectTrigger
                            className="flex bg-white  w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
                            size="sm"
                            aria-label="Select a value"
                        >
                            <SelectValue placeholder="All Availability" className="text-black" />
                        </SelectTrigger>
                        <SelectContent >
                            <SelectItem value="All Availability" className="rounded-full">
                                All Availability
                            </SelectItem>
                            <SelectItem value="In Stock" className="rounded-full">
                                In Stock
                            </SelectItem>
                            <SelectItem value="Accessories" className="rounded-full">
                                In Stock
                            </SelectItem>
                        </SelectContent>
                    </Select>
                    <Select>
                        <SelectTrigger
                            className="flex bg-white  w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden rounded-full"
                            size="sm"
                            aria-label="Select a value"
                        >
                            <SelectValue placeholder="All Status" className="text-black" />
                        </SelectTrigger>
                        <SelectContent >
                            <SelectItem value="All Status" className="rounded-full">
                                All Status
                            </SelectItem>
                            <SelectItem value="Published" className="rounded-full">
                                Published
                            </SelectItem>
                            <SelectItem value="Draft" className="rounded-full">
                                Draft
                            </SelectItem>
                            <SelectItem value="UnPublished" className="rounded-full">
                                UnPublished
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
        <div className="overflow-hidden rounded-md ring-1 ring-clay-ring flex flex-col border gap-3 ">
            <Table>
                <TableHeader>
                    <TableRow
                        className="hover:bg-transparent ring-1 "
                    >
                        <TableHead className="font-bold">Product</TableHead>
                        <TableHead className="font-bold">Category</TableHead>
                        <TableHead className="font-bold">Price</TableHead>
                        <TableHead className="font-bold">Availability</TableHead>
                        <TableHead className="font-bold">Status</TableHead>
                        <TableHead className="font-bold">Updated</TableHead>
                        <TableHead className="text-right font-bold">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {allProducts.map((product) => (
                        <TableRow key={product.id}>
                            <TableCell>
                                {product.image ? (
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        width={80}
                                        height={80}
                                        className="inline-block size-20 rounded-md object-cover"
                                    />
                                ) : (
                                    <div className="inline-flex size-20 items-center justify-center rounded-md bg-warm-white text-xs text-muted-clay">
                                        No image
                                    </div>
                                )}
                                <div className="ml-3 inline-block font-medium">{product.name}</div>
                            </TableCell>
                            <TableCell>
                                <span className={`inline-flex rounded-full px-2.5 py-1 text-xs  bg-clay-ring/70 text-charcoal font-bold`}
                                >
                                    {product.category}
                                </span>
                            </TableCell>
                            <TableCell className="font-medium">
                                ₹{" "}{product.price.toFixed(2)}
                            </TableCell>
                            <TableCell>
                                <span
                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${availabilityStyles[product.availability]}`}
                                >
                                    {product.availability}
                                </span>
                            </TableCell>
                            <TableCell>
                                <span
                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[product.status]}`}
                                >
                                    {product.status}
                                </span>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                                {product.updated}
                            </TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        aria-label={`Actions for ${product.name}`}
                                        className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <MoreHorizontal className="size-4" />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>View product</DropdownMenuItem>
                                        <DropdownMenuItem>Edit product</DropdownMenuItem>
                                        <DropdownMenuItem variant="destructive">
                                            Delete product
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    </>
    )
}


export function InputInline() {
    return (
        <Field orientation="horizontal">
            <input
                type="search"
                placeholder="Search templates..."
                className="w-full rounded-xl border border-sand bg-white px-4 py-3 text-sm text-charcoal outline-none transition focus:border-muted-clay focus:ring-2 focus:ring-muted-clay/20 sm:max-w-md"
            />
        </Field>
    );
}