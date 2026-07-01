const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const URL = "mongodb://shivampathak95281_db_user:1Sp3lgv8OqjYOZp1@ac-1oo1uzu-shard-00-00.v6je4i7.mongodb.net:27017,ac-1oo1uzu-shard-00-01.v6je4i7.mongodb.net:27017,ac-1oo1uzu-shard-00-02.v6je4i7.mongodb.net:27017/?ssl=true&replicaSet=atlas-og4em9-shard-0&authSource=admin&appName=Cluster0";

const app = express();

app.use(express.json());
app.use(cors());

app.post("/sm", (req, res) => {

    // Validation Start

    if(req.body.movie === "")
    {
        res.send({msg:"please enter movie"});
        return;
    }

    if(req.body.movie.trim() === "")
    {
        res.send({msg:"movie cannot contain only spaces"});
        return;
    }

    if(req.body.year === "")
    {
        res.send({msg:"please enter year"});
        return;
    }

    if(req.body.year < 1900 || req.body.year > new Date().getFullYear())
    {
        res.send({msg:"invalid year"});
        return;
    }

    // Validation End

    const con = new MongoClient(URL);
    const db = con.db("movies1july26");
    const coll = db.collection("movies");

    const doc = {
        "movie": req.body.movie,
        "year": req.body.year,
        "watched": false
    };

    coll.insertOne(doc)
    .then(response => {
        res.send(response);
    })
    .catch(error => {
        res.send(error);
    });

});

app.get("/gm", (req, res) => {

    const con = new MongoClient(URL);
    const db = con.db("movies1july26");
    const coll = db.collection("movies");

    coll.find().toArray()
    .then(response => {
        res.send(response);
    })
    .catch(error => {
        res.send(error);
    });

});

app.delete("/dm", (req, res) => {

    const con = new MongoClient(URL);
    const db = con.db("movies1july26");
    const coll = db.collection("movies");

    const doc = {
        "_id": new ObjectId(req.body._id)
    };

    console.log(doc);

    coll.deleteOne(doc)
    .then(response => {
        res.send(response);
    })
    .catch(error => {
        res.send(error);
    });

});

app.put("/um", async (req, res) => {

    const con = new MongoClient(URL);
    const db = con.db("movies1july26");
    const coll = db.collection("movies");

    const filter = {
        "_id": new ObjectId(req.body._id)
    };

    const doc = await coll.find(filter).toArray();

    coll.updateOne(
        filter,
        {
            $set: {
                "watched": !doc[0].watched
            }
        }
    )
    .then(response => {
        res.send(response);
    })
    .catch(error => {
        res.send(error);
    });

});

app.listen(9000, () => {
    console.log("ready @ 9000");
});