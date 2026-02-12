export const fetchData = (url) => {
  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
      }

      return response.json();
    })
    .then((data) => {
      console.log(data);
    })
    .catch((err) => {
      console.error(`An error occurred: ${err.message}`);
    });
};

export const getProducts = () => {
  fetch("https://dummyjson.com/products")
    .then((response) => {
      if (!response.ok) {
        throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
      }

      return response.json();
    })
    .then((data) => {
      console.log(data);
    })
    .catch((err) => {
      console.error(`An error occurred: ${err.message}`);
    });
};

export const getProductById = (id) => {
    fetch(`https://dummyjson.com/products/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
      }

      return response.json();
    })
    .then((data) => {
      console.log(data.title);
    })
    .catch((err) => {
      console.error(`An error occurred: ${err.message}`);
    });
};

export const searchProducts = (query) => {};
