class TextOperation {
    constructor(type, character) {
        this.type = type;
        this.character = character;
    }
}

class TextEditor {
    constructor() {
        this.text = '';
        this.stack = [];
    }

    addText(character) {
        this.text += character;
        this.stack.push(new TextOperation('add', character));
        this.display();
    }

    deleteText() {
        if (this.text.lenth === 0) {
            console.log('Nothing to delete!');
            return;
        }
        const character = this.text[this.text.length -1];
        this.text = this.text.slice(0, -1);
        this.stack.push(new TextOperation('delete', character));
        this.display()
    }
    
    undo() {
        if (this.stack.length === 0) {
            console.log('Nothing to undo!');
            return;
        }
        const lastOperation = this.stack.pop();
        if (lastOperation.type === 'add') {
            this.text = this.text.slice(0, -1);
        } else if (lastOperation.type === 'delete') {
            this.text += lastOperation.character;
        }
        this.display();    
    }

    display() {
        console.log(`Current text: '${this.text}'`);
    }
}

module.exports = { TextEditor, TextOperation };