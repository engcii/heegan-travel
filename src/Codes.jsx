export const getData = async (url, sql, display) => {
     try {
          const response = await fetch(url, {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify({ sql })
          });
          const data = await response.json();
          display(data);
     } catch (err) {
          console.log("erro is :", err)
     }
}

export const sendData = async (url, obj, display) => {
     try {
          const response = await fetch(url, {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify(obj)
          });
          const result = await response.json();
          display(result.message)
          // console.log(result)
     } catch (err) {
          console.log(err)
     }
}