
import DashboardHeader from "@/components/dashboard/header/header";
import { IconTag, IconPlus, IconEye } from '@tabler/icons-react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    IconPhotoPlus, IconArrowNarrowLeft
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button"
import {
    Field,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

function AddCategoryPage({ action }: { action: () => void }) {
    const Header = {
        Title: "Top heading",
        Description: "Manage your product categories",
        buttonText: { string: "Save Category", class: "rounded-full cursor-pointer", },
        BackbuttonText: { class: "rounded-full cursor-pointer  px-5 w-10 h-10 ", icon: <IconArrowNarrowLeft size={20} />, action: action },
        className: "px-2"
    }
    return (<>
        <div className="flex  flex-col bg-warm-white p-4">

            <DashboardHeader Data={Header} />
            <div className="flex  flex-col">
                <div className="@container/main flex gap-2">
                    <Addcatagory />
                    <Card className="w-8/12 h-fit bg-warm-white">
                        <CardHeader className="flex gap-3 items-center">
                            <IconEye className="text-clay-active" size={40} /><p className="text-2xl font-bold">Preview</p>
                        </CardHeader>
                        <CardContent>
                            <CardHeader className="flex rounded-2xl justify-center flex-col items-center gap-3 bg-clay-ring/50 p-10">
                                <IconPhotoPlus size={70} />
                                <span className="text-2xl font-bold">Upload Category Image</span>

                                <p>Drag and drop or click to browse
                                    Supports JPG ,PNG ,WEBP (Max 5mb)</p>
                            </CardHeader>
                            <CardHeader className="flex rounded-2xl p-0 flex-col pt-3  gap-1">
                                <span className="text-2xl font-bold"> Category Name</span>
                                <p>0 product</p>
                            </CardHeader>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </>)
}
function Addcatagory() {
    return (<Card className="w-8/12 bg-warm-white">
        <CardHeader className="flex gap-3 items-center">
            <IconTag className="text-clay-active" /><p className="text-2xl font-bold">Catagory</p>
        </CardHeader>
        <CardContent>
            <CardHeader className="flex rounded-2xl h-56 justify-center flex-col items-center gap-3 bg-clay-ring/50 ">
                <IconPhotoPlus size={70} />
                <span className="text-2xl font-bold">Upload Category Image</span>

                <p>Drag and drop or click to browse
                    Supports JPG ,PNG ,WEBP (Max 5mb)</p>
            </CardHeader>
            <InputFieldgroup />
        </CardContent>
    </Card>
    )
}
function InputFieldgroup() {
    return (
        <FieldGroup className="pt-3">
            <Field>
                <FieldLabel htmlFor="fieldgroup-name" className="text-2xl font-bold">Catagory Name</FieldLabel>
                <Input id="fieldgroup-name" required={true} placeholder="Jordan Lee" />
            </Field>

            <Field className="w-full" orientation="horizontal">
                <Button type="submit" variant="clay" className="w-full"><IconPlus />Add catagory</Button>
            </Field>
        </FieldGroup>
    )
}

export default AddCategoryPage;