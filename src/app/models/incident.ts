export interface Incident {
    id?: number,
    title: string,
    descriptiont: string,
    status: string,
    category: string,
    customer_id: number,
    agent_id: number,
    dispatcher_id: number,
    resolutor_id: number,
    date_time: string,
    priority: string,
    comments: string,
}
