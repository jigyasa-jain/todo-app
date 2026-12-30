import Todo from "../models/todoModel.js";

export const create=async(req,res)=>{
    try{
    const {title,completed}=req.body;
    const todo= await Todo.create({
        title,
        completed,
        user:req.user.userId,
        history: [{ action: `Created task "${title}"` }],
    })
    res.status(200).json({message:"todo created",todo});
}
catch(error){
    res.status(500).json({
        errors:error.message}
    )}
}
;

export const remove=async(req,res)=>{
    try{
        const deletedTodo = await Todo.findOneAndDelete({_id:req.params.id,user:req.user.userId});
        if(!deletedTodo){
            return res.status(404).json({message:"todo not found"});
        }
        res.status(200).json({message:"todo deleted"});
    }

catch(error){
    res.status(400).json({errors:error.message})
}
}

export const update = async (req, res) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!todo) {
      return res.status(404).json({ message: "todo not found" });
    }

    if (req.body.title && req.body.title !== todo.title) {
      todo.history.push({
        action: `Renamed from "${todo.title}" to "${req.body.title}"`,
      });
      todo.title = req.body.title;
    }

    if (
      typeof req.body.completed === "boolean" &&
      req.body.completed !== todo.completed
    ) {
      const statusText = req.body.completed ? "Completed" : "Pending";
      todo.history.push({ action: `Marked as ${statusText}` });
      todo.completed = req.body.completed;
    }

    const updatedTodo = await todo.save();
    res.status(200).json({ message: "todo updated", updatedTodo });
  } catch (error) {
    res.status(400).json({ errors: error.message });
  }
};


export const fetch=async(req,res)=>{
    try{
        const fetched_Todo= await Todo.find({ user: req.user.userId }).sort({createdAt:-1});
    
        res.status(200).json({message:"todo's fetched..",fetched_Todo});
    }
catch(error){
    res.status(400).json({errors:error.message})
}
};