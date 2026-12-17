export function validateInvoice(item,quantity,price){
  const label=String(item).trim(), q=String(quantity).trim(), amount=String(price).trim();
  if(!label||label.length>80)return {status:422,error:"Item must contain 1–80 characters."};
  if(!/^\d+$/.test(q)||Number(q)<1||Number(q)>1000)return {status:422,error:"Quantity must be a whole number from 1 to 1000."};
  if(!/^\d{1,6}(?:\.\d{1,2})?$/.test(amount))return {status:422,error:"Enter a non-negative price with up to 2 decimal places."};
  const [whole,decimal=""]=amount.split(".");
  const unitCents=Number(whole)*100+Number(decimal.padEnd(2,"0"));
  const totalCents=Number(q)*unitCents;
  return {status:200,data:{item:label,quantity:Number(q),unitCents,totalCents,currency:"USD"}};
}

export const invoiceTests=[
 ["Integer-cent total",()=>validateInvoice("Design","3","125.00").data.totalCents===37500],
 ["Exact decimal cents",()=>validateInvoice("Item","3","0.10").data.totalCents===30],
 ["Reject empty item",()=>validateInvoice(" ","1","1").status===422],
 ["Reject fractional quantity",()=>validateInvoice("Item","1.5","10").status===422],
 ["Reject negative price",()=>validateInvoice("Item","2","-1.00").status===422],
 ["Reject extra decimal places",()=>validateInvoice("Item","2","1.999").status===422]
];
