import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import StreamList from "./stream-list"
import Link from "next/link"




export default function ScheduledPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-balance">Vidos and Scheduled Streams</h1>
                    <p className="text-muted-foreground">Manage your upcoming and past stream schedules.</p>
                </div>
                <Link href={"/dashboard/upload"} passHref>
                    <Button className="bg-primary hover:bg-primary/90 cursor-pointer">
                        <Plus className="mr-2 h-4 w-4" />
                        Schedule New Stream
                    </Button>
                </Link>
            </div>
            <StreamList />
        </div>
    )
}
