import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // HTTP Error
  // Network Error
  //
  // 1
    // fetch("https://jsonplaceholder.typicode.com/todos")
    //   .then((response) => response.json())
    //   .then((data) => {
    //     setUsers(data);
    //   });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error(
            `Http Error ${response.status} - ${response.statusText}`
          );
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);


  if (loading)
    return (
      <p style={{ color: "green", textAlign: "center" }}>
        لطفا منتظر بمانید، در حال دریافت اطلاعات ...
      </p>
    );

  if (error)
    return (
      <p style={{ color: "red", textAlign: "center" }}>
        Error: {error.message}
      </p>
    );

  return (
    <>
      <ul>
        {users.map((item) => (
          <li key={item.id}>{`${item.id}. ${item.title}`}</li>
        ))}
      </ul>
    </>
  );
}

export default App;




// import { useEffect, useState } from "react";

// function App() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // HTTP Error
//   // Network Error

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         const response = await fetch("https://fakestoreapi.com/products");

//         if (!response.ok) {
//           throw new Error(
//             `Http Error ${response.status} - ${response.statusText}`
//           );
//         }

//         const data = await response.json();
//         setProducts(data);
//       } catch (err) {
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   if (loading) return <p>لطفا منتظر بمانید، در حال دریافت اطلاعات ...</p>;

//   if (error) return <p style={{ color: "red" }}>Error: {error.message}</p>;

//   return (
//     <>
//       <ul>
//         {products.map((product) => (
//           <li key={product.id}>{`${product.id}. ${product.title}`}</li>
//         ))}
//       </ul>
//     </>
//   );
// }

// export default App;

