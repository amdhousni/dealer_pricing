# Dealer Pricing Microservice (Node.js)

Node.js/Express microservice of the dealer evaluation application. It returns the
price a dealer offers for a product, and the prices of every dealer selling a
product.

## Endpoints

| Method | Path                          | Response                                                        |
| ------ | ----------------------------- | --------------------------------------------------------------- |
| GET    | `/price/<dealer>/<product>`   | `{"message": "The price of Laptop at Ez PC is $1050"}`           |
| GET    | `/allprice/<product>`         | `{"prices": [{"key": "Binglee", "value": 120}, ...]}`            |
| GET    | `/health`                     | `{"status": "ok"}`                                              |

## Run locally

```bash
npm install
npm start                 # http://localhost:8080
```

```bash
curl http://localhost:8080/price/Ez%20PC/Laptop
curl http://localhost:8080/allprice/Headphones
```

## Run in a container

```bash
docker build -t dealer-pricing .
docker run -p 8080:8080 dealer-pricing
```
