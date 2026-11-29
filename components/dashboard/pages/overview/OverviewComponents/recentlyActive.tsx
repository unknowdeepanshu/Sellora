import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { IconBoltFilled } from '@tabler/icons-react';
function RecentActivity() {
    return (<>
        <Card className="w-full min-w-0 bg-warm-white">
            <CardHeader className="flex gap-3 items-center">
                <IconBoltFilled className="text-clay-active" /><p className="text-2xl font-bold">recent activity</p>
            </CardHeader>
            <CardContent>

            </CardContent>
        </Card>
    </>);
}

export default RecentActivity;