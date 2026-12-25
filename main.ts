input.onButtonPressed(Button.A, function () {
    clignotant = 0
    flash = 1
    startflash()
})
input.onButtonPressed(Button.AB, function () {
    clignotant = 0
    flash = 0
    strip.clear()
    strip.show()
})
input.onButtonPressed(Button.B, function () {
    clignotant = 1
    flash = 0
    startclignotant()
})
function startclignotant () {
    clignotant = 1
    strip.clear()
    while (clignotant == 1) {
        strip.clear()
        strip.setPixelColor(2, neopixel.colors(NeoPixelColors.Orange))
        strip.show()
        basic.pause(200)
        strip.clear()
        strip.setPixelColor(1, neopixel.colors(NeoPixelColors.Orange))
        strip.setPixelColor(3, neopixel.colors(NeoPixelColors.Orange))
        strip.show()
        basic.pause(200)
        strip.clear()
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Orange))
        strip.setPixelColor(4, neopixel.colors(NeoPixelColors.Orange))
        strip.show()
        basic.pause(200)
    }
}
function startflash () {
    flash = 1
    strip.clear()
    while (flash == 1) {
        for (let index = 0; index <= 4; index++) {
            strip.setPixelColor(index, neopixel.colors(NeoPixelColors.Blue))
        }
        strip.show()
        basic.pause(200)
        strip.clear()
        strip.show()
        basic.pause(200)
    }
}
let flash = 0
let clignotant = 0
let strip: neopixel.Strip = null
strip = neopixel.create(DigitalPin.P0, 5, NeoPixelMode.RGB)
strip.clear()
strip.show()
basic.forever(function () {
    if (true) {
    	
    } else {
    	
    }
})
