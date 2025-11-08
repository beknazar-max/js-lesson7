const tasks = [
    {
        text: 'Сделать домашку',
        done: false,
        id: 1
    },
    {
        text: 'Пойти на прогулку',
        done: false,
        id: 2
    }
]

const todoBody = document.querySelector('.todo-body')
const addbtn = document.querySelector('#add')
const textInput = document.querySelector('#text')

addbtn.onclick = () => {
    console.log(textInput.value);
    const newTask = {
        text: textInput.value,
        done: false,
        id: 3
    }
    tasks.push(newTask)
    console.log(tasks);
    
}


for (const t of tasks) {
    todoBody.innerHTML += `  <div class="todo-items raunded p-2 my-3 bg-info d-flex justify-content-between align-items-center">
                <div class="text">
                    <input type="radio">
                    <span>${t.text}</span>
                </div>
                <div class="btns">
                    <button class="btn btn-primary">E</button>
                    <button class="btn btn-danger">D</button>
                </div>
            </div>`
}