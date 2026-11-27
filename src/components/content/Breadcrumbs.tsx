export interface Crumb { label:string; href:string }
export function Breadcrumbs({items}:{items:Crumb[]}){ return <nav aria-label="Breadcrumb"><ol className="breadcrumbs">{items.map((item,index)=><li key={item.href}>{index===items.length-1?<span aria-current="page">{item.label}</span>:<a href={item.href}>{item.label}</a>}</li>)}</ol></nav>; }
