"use strict";

const AWS = require("aws-sdk");

const fetchitem = async (event) => {
  const dynamoDb = new AWS.DynamoDB.DocumentClient();
  const { id } = event.pathParameters;
   
  let item;

  try {
    const result = await dynamoDb.get({
      TableName: process.env.DYNAMODB_TABLE,
      Key: { id },
    }).promise();
    item = result.Item;
    }
    catch (error) {
      console.error("Error fetching item:", error);
    }

    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Could not fetch item" }),
    };

}

module.exports = {
  handler: fetchitem,
};