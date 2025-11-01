let global_number = 0
let operator_selected = ""
let global_result = 0

function add_number(number) {
    let num = number
    const display = document.getElementById("display")
    display.value = display.value + num
    global_number = display.value
    return global_number
}

function clear_display() {
    document.getElementById("multi-button").disabled = false
    document.getElementById("division-button").disabled = false
    document.getElementById("sum-button").disabled = false
    document.getElementById("subtract-button").disabled = false
    const display = document.getElementById("display")
    display.value = ""
    display.placeholder = ""
    global_number = 0
    global_result = 0
    return display.value
}

function add_operation(operator) {
    const display = document.getElementById("display")
    let global_num = parseFloat(global_number)
    switch (operator) {
        case '+':
            document.getElementById("multi-button").disabled = true
            document.getElementById("division-button").disabled = true
            display.value = ""
            global_result = global_result + global_num
            global_number = 0
            display.placeholder = global_result
            operator_selected = "+"
            break
        case '-':
            document.getElementById("multi-button").disabled = true
            document.getElementById("division-button").disabled = true
            if (global_result == 0) {
                global_result = global_num
            } else {
                global_result = global_result - global_num
            }
            display.value = ""
            global_number = 0
            display.placeholder = global_result
            operator_selected = "-"
            break
        case '*':
            document.getElementById("sum-button").disabled = true
            document.getElementById("subtract-button").disabled = true
            if (global_result == 0) {
                global_result = global_num
            } else {
                global_result = global_result * global_num
            }
            display.value = ""
            global_number = 1
            display.placeholder = global_result
            operator_selected = "*"
            break
        case '/':
            document.getElementById("sum-button").disabled = true
            document.getElementById("subtract-button").disabled = true
            if (global_result == 0) {
                global_result = global_num
            } else {
                global_result = global_result / global_num
            }
            display.value = ""
            global_number = 1
            display.placeholder = global_result
            operator_selected = "/"
            break
    }
}

function result_button() {
    const display = document.getElementById("display")
    let global_num = parseFloat(global_number)
    switch (operator_selected) {
        case '+':
            global_result = global_result + global_num
            display.value = ""
            display.placeholder = global_result
            break
        case '-':
            if (global_result == 0) {
                global_result = global_num
            } else {
                global_result = global_result - global_num
            }
            display.value = ""
            display.placeholder = global_result
            break
        case '*':
            if (global_result == 0) {
                global_result = global_num
            } else {
                global_result = global_result * global_num
            }
            display.value = ""
            display.placeholder = global_result
            break
        case '/':
            if (global_result == 0) {
                global_result = global_num
            } else {
                global_result = global_result / global_num
            }
            display.value = ""
            display.placeholder = global_result
            break
    }
    if (operator_selected != "*" && operator_selected != "/") {
        global_number = 0
    } else {
        global_number = 1
    }
    operator_selected = ""
}