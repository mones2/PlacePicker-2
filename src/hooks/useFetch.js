import { useEffect,useState } from "react";
export function useFetch(fetchFn,inintialValue ){
    const [isFetching,setIsFetching] = useState();
    const [error, setError] = useState();
    const [fetchedData,setFetchData] = useState(inintialValue);
    useEffect(() => {
        async function fetchData() {
          setIsFetching(true);
          try {
            const data = await fetchFn();
            setFetchData(data );
          } catch (error) {
            setError({ message: error.message || 'Failed to fetch data.' });
          }
    
          setIsFetching(false);
        }
    
        fetchData();
      }, [fetchFn]);
      return {
        isFetching,
        fetchedData,
        error
      }
}