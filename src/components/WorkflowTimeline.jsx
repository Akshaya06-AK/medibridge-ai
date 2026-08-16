export default function WorkflowTimeline({
steps,
selected,
setSelected
}){


return(

<div className="space-y-4">


{
steps.map((step,index)=>(


<div

key={step.id}

onClick={()=>setSelected(step)}

className={`p-4 rounded-xl cursor-pointer shadow
${selected.id===step.id
?
"bg-indigo-600 text-white"
:
"bg-white"
}`}

>


<div className="flex gap-4 items-center">


<div className="text-2xl">
{step.icon}
</div>


<div>

<h3 className="font-bold">
{index+1}. {step.title}
</h3>


<p>
{step.status}
</p>


</div>


</div>


</div>


))

}


</div>

)

}