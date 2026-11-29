import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    IconCategoryPlus,
    IconEye,
    IconPlus,
    IconShoppingBag,
} from "@tabler/icons-react";
import { Rocket } from 'lucide-react';

const quickActions = [
    { label: "Add Product", icon: <IconPlus /> },
    { label: "Add Category", icon: <IconCategoryPlus /> },
    { label: "View Products", icon: <IconShoppingBag /> },
    { label: "View Categories", icon: <IconEye /> },
];

function QuickAction() {
    return (<>
        <Card className="w-full min-w-0 bg-warm-white">
            <CardHeader className="flex gap-3 items-center">
                <Rocket className="text-clay-active" /><p className="text-2xl font-bold">Quick Actions</p>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {quickActions.map(({ label, icon }) => (
                        <Card key={label} className="overflow-hidden bg-clay-ring">
                            <CardHeader className="flex flex-col items-center gap-3 bg-clay-ring text-white">
                                {icon}
                                <span>{label}</span>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </CardContent>
        </Card>
    </>);
}

export default QuickAction;