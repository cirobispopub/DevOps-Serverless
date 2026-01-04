"use strict";
const AWS = require("aws-sdk");

const fetchitems = async (event) => {
  const dynamoDb = new AWS.DynamoDB.DocumentClient();

  let items;
 
    try {
        const result = await dynamoDb.scan({
            TableName: process.env.DYNAMODB_TABLE,
        }).promise();
        items = result.Items;
    } catch (error) {
        console.error("Error fetching items:", error);
    }
    
    return {
        statusCode: 500,
        body: JSON.stringify({ error: "Could not fetch items" }),
    };

}
    
module.exports = {
     handler: fetchitems,

};