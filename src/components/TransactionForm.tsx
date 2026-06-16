import { useState } from "react";

type Props ={
  setTransactions: React.Dispatch<React.SetStateAction<any[]>>;
};

const TransactionForm = ({setTransactions} : Props) => {

const [title, setTitle] = useState("");
const [amount, setAmount] = useState("");
const [type, setType] = useState("income");

const handleSubmit = (e: React.FormEvent) => {
 e.preventDefault();

 if(!title || !amount){
  return;
 }

 const newTransaction = {
  id: Date.now(),
  title,
  amount: Number(amount),
  type,
  date: new Date().toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year:"numeric",
  })
 };

 setTransactions((prev: any[]) => [...prev , newTransaction]);

  setTitle("");
  setAmount("");
  setType("income");
 };


  return (
    <div className="bg-white rounded-2xl shadow-md p-6 h-fit">
        
        <h2 className="text-xl font-semibold mb-2">Add Transaction</h2>
    
       <form className="flex flex-col gap-2"
       onSubmit={handleSubmit}
       >
      <div>
        <label htmlFor="title" className="block mb-1 font-medium">Title</label>
        <input type="text" 
        id="title"
        placeholder="Enter title (e.g. Salary, food)"
        className="w-full border rounded-lg p-2"
        value={title}
        onChange={(e) => {
         setTitle(e.target.value)
        }}
        />
      </div>

      <div className="flex flex-col">
       <label htmlFor="amount" className="block mb-1 font-medium">Amount</label> 
       <input type="number" 
       id="amount"
       placeholder="Enter amount"
      className="w-full border rounded-lg p-2"
      value={amount}
      onChange={(e) => {
        setAmount(e.target.value)
      }}
       />
      </div>

      <div className="flex flex-col mb-3 ">
        <label htmlFor="type" className="block mb-1 font-medium">Type</label>
        <select id="type" className="w-full border rounded-lg p-2"
        value={type}
        onChange={(e) => {
          setType(e.target.value)
        }}
        >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
        </select>
      </div>

      <button
       type="submit" 
       className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium"> + Add Transaction</button>
      </form>
    </div>
  )
}

export default TransactionForm
