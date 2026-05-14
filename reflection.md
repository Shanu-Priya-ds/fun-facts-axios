## Why was it important to re-format the data from the Useless Facts API before sending it to your own client? What are the benefits of an API providing a clean, minimal response?
 - It is important to re-format the api response before sending it to the client, only to send the necessary data to the client by ignoring the internal Ids.
 - Benefits: no need to reformat the data at the client side and client can easily convert the data into JS object show it in the UI.

## In the catch block, why is it better to send a generic error message to the client instead of the actual error object from axios?
- we do not want the client to know that the data is retrieved by different server and to hide the shape of the data from external API
- Actual error may contain auth details, server URLs which are security violations

## How might you modify this application to get a fact in a different language if the external API supported it (e.g., with a query parameter like ?language=de)? 
 - retrieve the query parameter value from the req as
    ```req.query.language```
 -  append the above retrieved value to the axios req URL,
     ```await apiClient.get(`/facts/random?language=${value}`)```;
