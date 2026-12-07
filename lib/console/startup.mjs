import { write, sleep } from "./console.mjs";

export async function welcome()
{
await sleep(2000);

write("Welcome to Israel");    
await sleep(2000);
    
write("Your name is Yosef Mizrahi");   
await sleep("2000");
    
write("You are trying to get from Israel");
await sleep("2000")

write("Try using /help");


};