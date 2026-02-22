// import './App.css'
// import { useState, useEffect, useCallback, useMemo, useRef, useContext, createContext } from 'react';


// export default App {

//   // useState: useState is a React Hook that lets you add local state to a functional component. It returns a state variable and a function to update it, allowing your component to remember and react to user interactions.

//   const Counter = () => {
//     const [count, setCounter] = useState<number>(0);

//     return (
//       <div>
//         <p>Count: {count}</p>
//         <button onClick={() => setCounter(count + 1)}>+</button>
//         <button onClick={() => setCounter(count - 1)}>-</button>
//       </div>
//     )
//   }

//   // useEffect: useEffect is a React Hook that allows you to perform side effects in your function components. You can run code after the component renders, such as fetching data or subscribing to events, and you can control when it runs by specifying dependencies.

//   const DataFechter = () => {

//     const [details, setData] = useState<any[]>([]);

//     useEffect(() => {
//       fetch('http://dummyAPICall')
//         .then(response => response.json())
//         .then(data => setData(data))
//     }, []);

//     return (
//       {
//         details.map((item: any) => (
//           <div key={item.id}> {item.name} </div>
//         ))
//       }
//     );
//   }

//   // useRef: useRef is a React Hook that gives you a way to create a mutable reference that persists across renders. It doesn’t trigger a re-render when changed, and it’s often used to access or interact with a DOM element directly.

//   const InputFocus = () => {

//     const inputRef = useRef<HTMLInputElement>(null);

//     const focusInput = () => {
//       inputRef?.current?.focus();
//     }

//     return (
//       <div>
//         <input ref={inputRef} />
//         <button onClick={focusInput}> Focus</button>
//       </div>
//     )
//   }

//   // useMemo is a React Hook that remembers the result of a calculation so it only re-computes when its dependencies change. This helps avoid expensive calculations on every render.
  
//   const ExpensiveCalculation = () => {
//     const [number, setNumber] = useState<number>(1);

//     const expensiveResult = useMemo(() => {
//       let result = 0;
//       for (let i = 0; i <= 10000; i++) {
//         result += i;
//       }
//       result * number;
//     }, [number]);

//     return (
//       <div>
//         <p>Expensive Result : {expensiveResult}</p>
//         <button onClick={() => setNumber(number + 1)}>Increase</button>
//       </div>
//     )
//   }

//   // useContext: useContext is a React Hook that allows you to access values from a Context directly, so you can share values like global state or settings across components without prop drilling.

//   type userType = {name:string, setName(name:string): ()=>void};
//   const UserContext = createContext<userType | undefined>(undefined);

//   const ContextProvider = ({children}:{children:ReactNode}) =>{
//     const [name,setName] = useState('Aman');

//     return(
//       <UserContext.Provider value={{name,setName}}>
//         {children}
//         </UserContext.Provider>
//     )
//   }

//   const UserProfile = () => {
//     const context = useContext(UserContext);
//     if(!context) {
//       alert("Error occured!")
//     }

//     const [name,setName] = context;

//     return (
//       <div>
//         <p>User Name: {name}</p>
//         <button onClick={() => setName('Priya')}>Change Name to Priya</button>
//       </div>
//     )
//   }

//   // useCallback is a React Hook that memoizes a function, ensuring it is only recreated when its dependencies change. This helps avoid unnecessary re-renders and optimizes performance, especially when passing functions down to child components.


  
  
//   return { InputFocus, DataFechter, Counter, ExpensiveCalculation };
// }
