import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import axios from "axios";
import Loading from "../loading/Loading";
import { Typography } from "@mui/material";

function createData(
  orderId,
  time,
  symbol,
  exchange,
  orderType,
  qty,
  avg,
  tradeType,
  lmType,
  status
) {
  let date = new Date(time);
  time =
    date.getHours() +
    ":" +
    (date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes()) +
    ":" +
    date.getSeconds();
  orderType = orderType.toUpperCase();
  status = status.toUpperCase();

  return {
    orderId,
    time,
    symbol,
    exchange,
    orderType,
    qty,
    avg,
    tradeType,
    lmType,
    status,
  };
}

export default function OrdersTable({ status, refresh, setRefresh }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const getOrders = async () => {
    const userId = JSON.parse(localStorage.getItem("cmUser")).userid;
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/order/all?userId=${userId}&status=${status}`
      );
      if (response.status === 200) {
        setLoading(false);
        setRefresh(false);
        let allOrders = [];
        response.data.orders.map((order) => {
          allOrders.push(
            createData(
              order._id,
              order.createdAt,
              order.scripId.symbol,
              order.scripId.exchange,
              order.orderType,
              order.qty,
              order.price,
              order.productType,
              order.priceType,
              order.orderStatus
            )
          );
        });
        setOrders(allOrders);
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  useEffect(() => {
    if (refresh) getOrders();
  }, [refresh]);

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Time</TableCell>
            <TableCell align="right">Order type</TableCell>
            <TableCell align="right">Symbol</TableCell>
            <TableCell align="right">Exchange</TableCell>
            <TableCell align="right">Qty</TableCell>
            <TableCell align="right">Avg</TableCell>
            <TableCell align="right">Product type</TableCell>
            <TableCell align="right">Price type</TableCell>
            <TableCell align="right">Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={9} align="center">
                <Loading />
              </TableCell>
            </TableRow>
          ) : orders.length > 0 ? (
            orders.map((order) => (
              <TableRow key={order.orderId}>
                {/* All your <TableCell>s go here */}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={9} align="center">
                No orders
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
