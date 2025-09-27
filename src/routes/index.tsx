import { createFileRoute } from '@tanstack/react-router'
import {Button} from "@douyinfe/semi-ui";

export const Route = createFileRoute('/')({
    component: Index,
})

function Index() {
    return (
        <div className="p-2">
            <Button type={'primary'}>12312321</Button>
        </div>
    )
}