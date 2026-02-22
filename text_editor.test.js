const { TextEditor } = require('./text_editor');

// Normal Test Cases

test('adds a single character', () => {
    const editor = new TextEditor();
    editor.addText('H');
    expect(editor.text).toBe('H');
}); 

test('adds multiple character', () => {
    const editor = new TextEditor();
    editor.addText('H');
    editor.addText('i');
    expect(editor.text).toBe('Hi');
}); 

test('deletes last character', () => {
    const editor = new TextEditor();
    editor.addText('H');
    editor.addText('i');
    editor.deleteText();
    expect(editor.text).toBe('H');
}); 

test('undo reverses an add', () => {
    const editor = new TextEditor();
    editor.addText('H');
    editor.undo();
    expect(editor.text).toBe('');
}); 

test('undo reverses a delete', () => {
    const editor = new TextEditor();
    editor.addText('H');
    editor.deleteText();
    editor.undo();
    editor.undo();
    expect(editor.text).toBe('');
});

// Edge Test Cases

test('delete on empty test does not crash', () => {
    const editor = new TextEditor();
    editor.deleteText();
    expect(editor.text).toBe('');
}); 

test('undo more times than operations does not crash', () => {
    const editor = new TextEditor();
    editor.addText('H');
    editor.undo();
    editor.undo();
    expect(editor.text).toBe('');
}); 