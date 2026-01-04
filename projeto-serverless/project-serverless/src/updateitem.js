"use strict";

const AWS = require("aws-sdk");

const fetchitem = async (event) => {
  const {itemStatus} = JSON.parse(event.body);
  const {id} = event.pathParameters;
  
  const dynamoDb = new AWS.DynamoDB.DocumentClient();
  
  await dynamoDb.update({
    TableName: process.env.DYNAMODB_TABLE,
    Key: {id},
    UpdateExpression: "set itemStatus = :itemStatus",
    ExpressionAttributeValues: {
      ":itemStatus": itemStatus,
    },
    ReturnValues: "ALL_NEW",
  }).promise();
    return {
        statusCode: 200,
        body: JSON.stringify({ message: "Item updated successfully" }),
    };
}

module.exports = {
  handler: updateitem,
};

