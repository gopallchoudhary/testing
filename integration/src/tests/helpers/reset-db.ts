import { prismaClient } from "../../db";


export async function clearDb() {
    await prismaClient.request.deleteMany()
}