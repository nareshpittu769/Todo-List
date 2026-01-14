const ActivitySchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',   
        required:true,
        index:true
    }
})


type: ObjectId: Stores the MongoDB ObjectId of another document.
ref: 'User': Declares that this ObjectId points to a document in the User model (i.e., the collection backing that model).
This enables populate(), which fetches and replaces the userId with the actual User document when you query.

```How it’s used (populate)```

// Suppose you have a Post model with userId referencing User:
```const post = await Post.findById(postId).populate('userId');```
// Now post.userId is the ``full User document instead of just an ObjectId``

You can also select specific fields to avoid over-fetching:

const post = await Post.findById(postId).populate({
  path: 'userId',
  select: 'name email -_id' // include name, email; exclude _id
});

Quick mental model

``` ObjectId = a pointer.```
``` ref = tells Mongoose what the pointer points to. ```
``` populate() = follows the pointer and fetches the actual document(s).```