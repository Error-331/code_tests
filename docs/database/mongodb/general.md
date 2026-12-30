# MongoDB

## BSON

Size of the document in bytes: 

```javascript

Object.bsonsize(doc)

```

## Document insertion

Insert multiple documents:

```javascript

db.movies.insertMany([
    {"_id" : 3, "title" : "Sixteen Candles"},
    {"_id" : 4, "title" : "The Terminator"},
    {"_id" : 4, "title" : "The Princess Bride"},
    {"_id" : 5, "title" : "Scarface"}],
    {"ordered" : false}
);

```

## Documents removal

Remove one document:

```javascript

db.movies.deleteOne({"_id" : 4});

```

Remove multiple documents:

```javascript

db.movies.deleteMany({"year" : 1984});

```

Clear entire collection:

```javascript

db.movies.drop();

```





deleteOne and deleteMany

Removing documents is usually a fairly quick operation. However, if you want to
clear an entire collection, it is faster to drop it:
> db.movies.drop()
> 
> Once a document is stored in the database, it can be changed using one of several
update methods: updateOne, updateMany, and replaceOne.
> 

> joe = db.people.findOne({"name" : "joe", "age" : 20});
{
"_id" : ObjectId("4b2b9f67a1f631733d917a7c"),
"name" : "joe",
"age" : 20
}
> joe.age++;
> db.people.replaceOne({"name" : "joe"}, joe);
E11001 duplicate key on update
> 
> 
> 
>

db.analytics.updateOne({"url" : "www.example.com"},
... {"$inc" : {"pageviews" : 1}})


db.users.updateOne({"_id" : ObjectId("4b253b067525f35f94b60a31")},
... {"$set" : {"favorite book" : "War and Peace"}})


db.users.updateOne({"name" : "joe"},
... {"$unset" : {"favorite book" : 1}})

db.blog.posts.updateOne({"author.name" : "joe"},
... {"$set" : {"author.name" : "joe schmoe"}})


db.games.updateOne({"game" : "pinball", "user" : "joe"},
... {"$inc" : {"score" : 50}})

db.games.updateOne({"game" : "pinball", "user" : "joe"},
... {"$inc" : {"score" : 10000}})


Array operators

> db.blog.posts.findOne()
{
"_id" : ObjectId("4b2d75476cc613d5ee930164"),
"title" : "A blog post",
"content" : "..."
}
> db.blog.posts.updateOne({"title" : "A blog post"},
... {"$push" : {"comments" :
...
{"name" : "joe", "email" : "joe@example.com",
...
"content" : "nice post."}}})
{ "acknowledged" : true, "matchedCount" : 1, "modifiedCount" : 1 }


You can push multiple values in one operation using the "$each"
modifer for "$push":
> db.stock.ticker.updateOne({"_id" : "GOOG"},
... {"$push" : {"hourly" : {"$each" : [562.776, 562.790, 559.123]}}})
> 
>


If you only want the array to grow to a certain length, you can use the "$slice"
modifier with "$push" to prevent an array from growing beyond a certain size, effec‐
tively making a “top N” list of items:
> db.movies.updateOne({"genre" : "horror"},
... {"$push" : {"top10" : {"$each" : ["Nightmare on Elm Street", "Saw"],
...
"$slice" : -10}}})
> 
> 
>



If the array is smaller than 10 elements (after the push), all elements will be kept. If
the array is larger than 10 elements, only the last 10 elements will be kept. Thus,
"$slice" can be used to create a queue in a document.
Finally, you can apply the "$sort" modifier to "$push" operations before trimming:
> db.movies.updateOne({"genre" : "horror"},
... {"$push" : {"top10" : {"$each" : [{"name" : "Nightmare on Elm Street",
...
"rating" : 6.6},
...
{"name" : "Saw", "rating" : 4.3}],
...
"$slice" : -10,
...
"$sort" : {"rating" : -1}}}})
>

This will sort all of the objects in the array by their "rating" field and then keep the
first 10. Note that you must include "$each"; you cannot just "$slice" or "$sort" an
array with "$push".


Using arrays as sets. You might want to treat an array as a set, only adding values if
they are not present. This can be done using "$ne" in the query document. For exam‐
ple, to push an author onto a list of citations, but only if they aren’t already there, use
the following:
> db.papers.updateOne({"authors cited" : {"$ne" : "Richie"}},
... {$push : {"authors cited" : "Richie"}})
This can also be done with "$addToSet", which is useful for cases where "$ne" won’t
work or where "$addToSet" describes what is happening better.
> 
> 
//////

For example, suppose you have a document that represents a user. You might have a
set of email addresses that they have added:
> db.users.findOne({"_id" : ObjectId("4b2d75476cc613d5ee930164")})
{
"_id" : ObjectId("4b2d75476cc613d5ee930164"),
"username" : "joe",
"emails" : [
"joe@example.com",
"joe@gmail.com",
"joe@yahoo.com"
]
}
When adding another address, you can use “$addToSet" to prevent duplicates:
> db.users.updateOne({"_id" : ObjectId("4b2d75476cc613d5ee930164")},
... {"$addToSet" : {"emails" : "joe@gmail.com"}})
{ "acknowledged" : true, "matchedCount" : 1, "modifiedCount" : 0 }
> db.users.findOne({"_id" : ObjectId("4b2d75476cc613d5ee930164")})
{
"_id" : ObjectId("4b2d75476cc613d5ee930164"),
"username" : "joe",
"emails" : [
"joe@example.com",
"joe@gmail.com",
"joe@yahoo.com",
]
}
> db.users.updateOne({"_id" : ObjectId("4b2d75476cc613d5ee930164")},
... {"$addToSet" : {"emails" : "joe@hotmail.com"}})
{ "acknowledged" : true, "matchedCount" : 1, "modifiedCount" : 1 }
> db.users.findOne({"_id" : ObjectId("4b2d75476cc613d5ee930164")})
{
"_id" : ObjectId("4b2d75476cc613d5ee930164"),
"username" : "joe",
"emails" : [
"joe@example.com",
"joe@gmail.com",
"joe@yahoo.com",
"joe@hotmail.com"
]
}



You can also use "$addToSet" in conjunction with "$each" to add multiple unique
values, which cannot be done with the "$ne"/"$push" combination. For instance, you
could use these operators if the user wanted to add more than one email address:
> db.users.updateOne({"_id" : ObjectId("4b2d75476cc613d5ee930164")},
... {"$addToSet" : {"emails" : {"$each" :
...
["joe@php.net", "joe@example.com", "joe@python.org"]}}})
{ "acknowledged" : true, "matchedCount" : 1, "modifiedCount" : 1 }
> db.users.findOne({"_id" : ObjectId("4b2d75476cc613d5ee930164")})
{
"_id" : ObjectId("4b2d75476cc613d5ee930164"),
"username" : "joe",
"emails" : [
"joe@example.com",
"joe@gmail.com",
"joe@yahoo.com",
"joe@hotmail.com"
"joe@php.net"
"joe@python.org"
]
}
>


Removing elements.

db.lists.insertOne({"todo" : ["dishes", "laundry", "dry cleaning"]})
If we do the laundry first, we can remove it from the list with the following:
> db.lists.updateOne({}, {"$pull" : {"todo" : "laundry"}})
>


Positional array modifications.

db.blog.posts.findOne()
{
"_id" : ObjectId("4b329a216cc613d5ee930192"),
"content" : "...",
"comments" : [
{
"comment" : "good post",
"author" : "John",
"votes" : 0
},
{
"comment" : "i thought it was too short",
"author" : "Claire",
"votes" : 3
},
{
"comment" : "free watches",
"author" : "Alice",
"votes" : -5
},
{
"comment" : "vacation getaways",
"author" : "Lynn",
"votes" : -7
}
]
}

If we want to increment the number of votes for the first comment, we can say the
following:
> db.blog.updateOne({"post" : post_id},
... {"$inc" : {"comments.0.votes" : 1}})

For example, if we have a user named John
who updates his name to Jim, we can replace it in the comments by using the posi‐
tional operator:
> db.blog.updateOne({"comments.author" : "John"},
... {"$set" : {"comments.$.author" : "Jim"}})

Updates using array filters.

MongoDB 3.6 introduced another option for updating indi‐
vidual array elements: arrayFilters. This option enables us to modify array ele‐
ments matching particular critera. For example, if we want to hide all comments with
five or more down votes, we can do something like the following:
db.blog.updateOne(
{"post" : post_id },
{ $set: { "comments.$[elem].hidden" : true } },
{
arrayFilters: [ { "elem.votes": { $lte: -5 } } ]
}
)

Upserts

For example, if you do an upsert that matches a key and increments to the value of
that key, the increment will be applied to the match:
> db.users.updateOne({"rep" : 25}, {"$inc" : {"rep" : 3}}, {"upsert" : true})
WriteResult({
"acknowledged" : true,
"matchedCount" : 0,
"modifiedCount" : 0,
"upsertedId" : ObjectId("5a93b07aaea1cb8780a4cf72")
})
> db.users.findOne({"_id" : ObjectId("5727b2a7223502483c7f3acd")} )
{ "_id" : ObjectId("5727b2a7223502483c7f3acd"), "rep" : 28 }
> 

////

Sometimes a field needs to be set when a document is created, but not changed on
subsequent updates. This is what "$setOnInsert" is for. "$setOnInsert" is an opera‐
tor that only sets the value of a field when the document is being inserted. Thus, we
could do something like this:
> db.users.updateOne({}, {"$setOnInsert" : {"createdAt" : new Date()}},
... {"upsert" : true})
{
"acknowledged" : true,
"matchedCount" : 0,
"modifiedCount" : 0,
"upsertedId" : ObjectId("5727b4ac223502483c7f3ace")
}
> db.users.findOne()
{
"_id" : ObjectId("5727b4ac223502483c7f3ace"),
"createdAt" : ISODate("2016-05-02T20:12:28.640Z")
}


Updating Multiple Documents


## Querying

### Generic

Match everything in the collection:

```shell

db.c.find()

```

Find all documents where the value for "age" is 30

```shell

db.users.find({"age" : 30})

```

Match a "name" key with the value "ser":

```shell

db.users.find({"name" : "ser"})

```

Multiple criteria search: 

```shell

db.users.find({"name" : "ser", "age" : 40})

```

### Keys to return

Return only "name" and "age" (and "_id"):

```shell

db.users.find({}, {"name" : 1, "age" : 1})

```

Exclude "age" and "_id":

```shell

db.users.find({}, {"age" : 0, "_id" : 0})

```

### Query Criteria

"$lt", "$lte", "$gt", and "$gte"

db.users.find({"age" : {"$gte" : 18, "$lte" : 30}})

///

These types of range queries are often useful for dates. For example, to find people
who registered before January 1, 2007, we can do this:
> start = new Date("01/01/2007")
> db.users.find({"registered" : {"$lt" : start}})
>

To query for documents where a key’s value is not equal to a certain value, you must
use another conditional operator, "$ne", which stands for “not equal.” If you want to
find all users who do not have the username “joe,” you can query for them using this:

db.users.find({"username" : {"$ne" : "joe"}})


#### OR Queries

"$in" can be used to query for a
variety of values for a single key. "$or" is more general; it can be used to query for
any of the given values across multiple keys.

If you have more than one possible value to match for a single key, use an array of
criteria with "$in". For instance, suppose we’re running a raffle and the winning
ticket numbers are 725, 542, and 390. To find all three of these documents, we can
construct the following query:
> db.raffle.find({"ticket_no" : {"$in" : [725, 542, 390]}})
>

"$in" is very flexible and allows you to specify criteria of different types as well as
values. For example, if we are gradually migrating our schema to use usernames
instead of user ID numbers, we can query for either by using this:
> db.users.find({"user_id" : {"$in" : [12345, "joe"]}})
>

If "$in" is given an array with a single value, it behaves the same as directly matching
the value. For instance, {ticket_no : {$in : [725]}} matches the same documents
as {ticket_no : 725}.

The opposite of "$in" is "$nin", which returns documents that don’t match any of
the criteria in the array. If we want to return all of the people who didn’t win anything
in the raffle, we can query for them with this:
> db.raffle.find({"ticket_no" : {"$nin" : [725, 542, 390]}})
>

"$in" gives you an OR query for a single key, but what if we need to find documents
where "ticket_no" is 725 or "winner" is true? For this type of query, we’ll need to
use the "$or" conditional. "$or" takes an array of possible criteria. In the raffle case,
using "$or" would look like this:
> db.raffle.find({"$or" : [{"ticket_no" : 725}, {"winner" : true}]})
> 
>
"$or" can contain other conditionals. If, for example, we want to match any of the
three "ticket_no" values or the "winner" key, we can use this:
> db.raffle.find({"$or" : [{"ticket_no" : {"$in" : [725, 542, 390]}},
...
{"winner" : true}]})
> 
*While "$or" will always work, use "$in" whenever possible as the query optimizer
handles it more efficiently.


#### $not

"$not" is a metaconditional: it can be applied on top of any other criteria. As an
example, let’s consider the modulus operator, "$mod". "$mod" queries for keys whose
values, when divided by the first value given, have a remainder of the second value:
> db.users.find({"id_num" : {"$mod" : [5, 1]}})
The previous query returns users with "id_num"s of 1, 6, 11, 16, and so on. If we
want, instead, to return users with "id_num"s of 2, 3, 4, 5, 7, 8, 9, 10, 12, etc., we can
use "$not":
> db.users.find({"id_num" : {"$not" : {"$mod" : [5, 1]}}})