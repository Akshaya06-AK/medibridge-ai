import { useState } from "react";
import { useNavigate } from "react-router-dom";

import WorkflowTimeline from "../components/WorkflowTimeline";
import AIPrediction from "../components/AIPrediction";
import DocumentVerification from "../components/DocumentVerification";

import { workflowSteps } from "../data/workflowData";


export default function Workflow(){

const nav = useNavigate();


const [steps,setSteps] = useState(workflowSteps);

const [selected,setSelected] = useState(workflowSteps[0]);

const patient =
  JSON.parse(localStorage.getItem("patients"))?.[0];



// Update workflow status
const updateStatus=(id,status)=>{

const updated = steps.map(step=>{

if(step.id===id){

return {
...step,
status:status
}

}

return step;

});


setSteps(updated);


const current = updated.find(
(step)=>step.id===id
);

setSelected(current);


};






return(

<div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-indigo-100 p-8">


<button

onClick={()=>nav("/dashboard")}

className="mb-6 bg-indigo-600 text-white px-5 py-2 rounded-xl"

>
← Dashboard
</button>





<div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-8">


<h1 className="text-4xl font-bold mb-8">
🏥 MediBridge AI
</h1>


<p className="text-gray-600 mb-8">
Smart Insurance Approval & Treatment Access Workflow
</p>





<div className="grid md:grid-cols-3 gap-8">





{/* Timeline */}

<div>

<h2 className="text-xl font-bold mb-4">
Treatment Journey
</h2>


<WorkflowTimeline

steps={steps}

selected={selected}

setSelected={setSelected}

/>


</div>







{/* Details */}

<div className="md:col-span-2">



<div className="bg-white p-6 rounded-2xl shadow">


<h2 className="text-2xl font-bold mb-4">

{selected.icon} {selected.title}

</h2>



<p className="mb-4">

Current Status:

<span className="font-bold text-indigo-600">
 {" "}
 {selected.status}
</span>

</p>







{/* Patient Registration */}

{
selected.id===1 &&

<div>

<h3 className="font-bold">
Patient Details
</h3>

const patient =
  JSON.parse(localStorage.getItem("patients"))?.[0];

<p>Patient ID: {patient?.id}</p>
<p>Name: {patient?.name}</p>
<p>Age: {patient?.age}</p>
<p>Department: {patient?.department}</p>
<p>Treatment: {patient?.treatment}</p>
<p>Insurance: {patient?.insurance}</p>


</div>

}








{/* Document Verification */}

{
selected.id===2 &&

<DocumentVerification/>

}







{/* AI Analysis */}

{
selected.id===3 &&

<AIPrediction/>

}








{/* Insurance */}

{
selected.id===4 &&

<div className="space-y-4">


<h3 className="font-bold text-lg">
🏥 Insurance Pre-Authorization
</h3>


<p>Provider: {patient?.insurance}</p>
<p>Policy Number: {patient?.policyNumber}</p>
<p>Claim Amount: ₹5,00,000</p>
<p>Status: Under Review</p>
<button

onClick={()=>
updateStatus(4,"Approved")
}

className="bg-green-600 text-white px-5 py-2 rounded-xl"

>
Approve Insurance
</button>


</div>

}








{/* Insurance Decision */}

{
selected.id===5 &&

<div>


<h3 className="font-bold">
🛡 Insurance Decision
</h3>


<p>
AI Recommendation:
Approve
</p>


<button

onClick={()=>
updateStatus(5,"Approved")
}

className="mt-4 bg-green-600 text-white px-5 py-2 rounded-xl"

>
Confirm Decision
</button>


</div>

}









{/* Doctor Approval */}

{
selected.id===6 &&

<div>


<h3 className="font-bold">
👨‍⚕️ Doctor Approval
</h3>

<p>Doctor: Dr. Kumar</p>

<p>Department: {patient?.department}</p>

<p>Status: Waiting for Approval</p>



<button

onClick={()=>
updateStatus(6,"Approved")
}

className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-xl"

>
Approve Treatment
</button>


</div>

}









{/* Treatment */}

{
selected.id===7 &&

<div>


<h3 className="font-bold">
🏥 Treatment Scheduling
</h3>

<p>Department: {patient?.department}</p>

<p>Treatment: {patient?.treatment}</p>

<p>Room Number: A102</p>

<p>Bed Number: B15</p>

<p>Date: 18-06-2026</p>


<button

onClick={()=>
updateStatus(7,"Scheduled")
}

className="mt-4 bg-purple-600 text-white px-5 py-2 rounded-xl"

>
Schedule Treatment
</button>


</div>

}









{/* Discharge */}

{
selected.id===8 &&

<div>


<h3 className="font-bold">
📋 Discharge & Claim Closure
</h3>

<p>Patient: {patient?.name}</p>

<p>Treatment Completed Successfully</p>

<p>Insurance Settled</p>

<p>Status: Ready for Discharge</p>

<button

onClick={()=>
updateStatus(8,"Completed")
}

className="mt-4 bg-black text-white px-5 py-2 rounded-xl"

>
Close Claim
</button>


</div>

}





</div>


</div>



</div>


</div>


</div>


)

}