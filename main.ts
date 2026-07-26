input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onGesture(Gesture.Shake, function () {
    azar = randint(1, 4)
    if (azar == 1) {
        basic.showString("MA")
    } else if (azar == 2) {
        basic.showString("PA")
    } else if (azar == 3) {
        basic.showString("LA")
    } else {
        basic.showString("SOL")
    }
})
let azar = 0
basic.showString("CADENA")
