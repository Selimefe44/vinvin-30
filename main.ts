game.splash("Bir zamanlar Wumun adında bir gezegen vardı")
game.splash("Bu gezegende VınVın adında değişik bir tür yaşardı")
game.splash("VınVın garip ve yuvarlak bir emojiye benziyordu ama...")
game.splash("Ağzı, gözleri aynı hizada ve ortadaydı.")
game.splash("Bu tür çok mutluydu ve huzur içinde yaşıyordu")
game.splash("VınVın'ın farklı türleri vardı bütün türleri saysak bitmez.")
game.splash("Ancak çok yaygın iki tür vardı:Kurnaz ve normal")
game.splash("İşte bazı günler geceleri gezegenin farklı bir aura yaydığı günler")
game.splash("Bir oyun oynanırdı ...")
game.splash("EBE VINVIN!!!")
let vinvinGorseli = assets.image`VınVın`
if (!vinvinGorseli) {
    vinvinGorseli = img`
        .....ffffff.....
        ...ff555555ff...
        ..f5555555555f..
        .f555555555555f.
        .f555555555555f.
        f55555555555555f
        f55f55ffff55f55f
        f55f55f55f55f55f
        f55555f55f55555f
        f555555ff555555f
        .f555555555555f.
        .f555555555555f.
        ..f5555555555f..
        ...ff444444ff...
        .....ffffff.....
    `
}
let npc = sprites.create(vinvinGorseli, SpriteKind.Player)
scene.setBackgroundImage(img`
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffcffffffffffcffffffffffffffffffffffffffffcffffffffffcffffffffffffffffffffffffffffcffffffffffcffffffffffffffffffffffffffffcffffffffffcffffffffffffffffffffff
    ffffffffffffffffcbcffffffffffffffffffffcffffffffffffffffcbcffffffffffffffffffffcffffffffffffffffcbcffffffffffffffffffffcffffffffffffffffcbcffffffffffffffffffffc
    fffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffff
    fffffffffffffffffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcffffffffffff
    fff3fffffffffffffffffffffbbbfffffffffffffff3fffffffffffffffffffffbbbfffffffffffffff3fffffffffffffffffffffbbbfffffffffffffff3fffffffffffffffffffffbbbffffffffffff
    ffb3bffffffffffffffffffffcbcffffffffffffffb3bffffffffffffffffffffcbcffffffffffffffb3bffffffffffffffffffffcbcffffffffffffffb3bffffffffffffffffffffcbcffffffffffff
    f33333ffffffffffffccfffffffffffffffffffff33333ffffffffffffccfffffffffffffffffffff33333ffffffffffffccfffffffffffffffffffff33333ffffffffffffccffffffffffffffffffff
    ff3b3fffffffffffffccffffffffffffffffffffff3b3fffffffffffffccffffffffffffffffffffff3b3fffffffffffffccffffffffffffffffffffff3b3fffffffffffffccffffffffffffffffffff
    ffbfbfffffffffffffffffffffffffffffcfffffffbfbfffffffffffffffffffffffffffffcfffffffbfbfffffffffffffffffffffffffffffcfffffffbfbfffffffffffffffffffffffffffffcfffff
    fffffffffffffffffffffffffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcffff
    fffffffffffcffffffffffffffffffffffcffffffffffffffffcffffffffffffffffffffffcffffffffffffffffcffffffffffffffffffffffcffffffffffffffffcffffffffffffffffffffffcfffff
    ffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcfffffffffffffffffffffffffffffffffffffcbcfffffffffffffffffffffffffff
    fffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fcfffffffffffffffffffffffffcfffffffffffffcfffffffffffffffffffffffffcfffffffffffffcfffffffffffffffffffffffffcfffffffffffffcfffffffffffffffffffffffffcffffffffffff
    fffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffcfffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffccfffffcffffffffffffffffffffffffffffffffccfffffcffffffffffffffffffffffffffffffffccfffffcffffffffffffffffffffffffffffffffccfffffcffffffffffffffffffffffffff
    ffffffccfffffffffffffcccccccccccffffffffffffffccfffffffffffffcccccccccccffffffffffffffccfffffffffffffcccccccccccffffffffffffffccfffffffffffffcccccccccccffffffff
    ffffffffffffffffccccccccccccccccccccffffffffffffffffffffccccccccccccccccccccffffffffffffffffffffccccccccccccccccccccffffffffffffffffffffccccccccccccccccccccffff
    fffffffffffffccccccccccccccccccccccccccffffffffffffffccccccccccccccccccccccccccffffffffffffffccccccccccccccccccccccccccffffffffffffffccccccccccccccccccccccccccf
    ccfffffffffcccccccccccccccccccccccccccccccfffffffffcccccccccccccccccccccccccccccccfffffffffcccccccccccccccccccccccccccccccfffffffffccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    bbbbbbbbbbbbccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccbbbbbbbb
    bbbbbbbbbbbbbbbbbccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccbbbbbbbbbbbbb
    bbbbbbbbbbbbbbbbbbbbbbbbbb3333bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb3333bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb3333bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb3333bbbbbbbbbb
    bbbbbbbbb3333333bbbbbbbbb33cbbbbbbbbbbbbbbbbbbbbb3333333bbbbbbbbb33cbbbbbbbbbbbbbbbbbbbbb3333333bbbbbbbbb33cbbbbbbbbbbbbbbbbbbbbb3333333bbbbbbbbb33cbbbbbbbbbbbb
    bbbbbbb33cccccbb33bbbbbbbccbbccbbbbbbbbbbbbbbbb33cccccbb33bbbbbbbccbbccbbbbbbbbbbbbbbbb33cccccbb33bbbbbbbccbbccbbbbbbbbbbbbbbbb33cccccbb33bbbbbbbccbbccbbbbbbbbb
    bbbbbbbcccbbbbbcccbbbbbbbbccccbbbbbbbbbbbbbbbbbcccbbbbbcccbbbbbbbbccccbbbbbbbbbbbbbbbbbcccbbbbbcccbbbbbbbbccccbbbbbbbbbbbbbbbbbcccbbbbbcccbbbbbbbbccccbbbbbbbbbb
    3bbbbbbbcccccccccbbbbbbbbbbbbbbb333333333bbbbbbbcccccccccbbbbbbbbbbbbbbb333333333bbbbbbbcccccccccbbbbbbbbbbbbbbb333333333bbbbbbbcccccccccbbbbbbbbbbbbbbb33333333
    333bbbbbbbcccccbbbbbbbbbbbbbbb333ccbbbbb333bbbbbbbcccccbbbbbbbbbbbbbbb333ccbbbbb333bbbbbbbcccccbbbbbbbbbbbbbbb333ccbbbbb333bbbbbbbcccccbbbbbbbbbbbbbbb333ccbbbbb
    cc3bbbbbbbbbbbbbbbbbbbbbbbbbbb3cccbbbccccc3bbbbbbbbbbbbbbbbbbbbbbbbbbb3cccbbbccccc3bbbbbbbbbbbbbbbbbbbbbbbbbbb3cccbbbccccc3bbbbbbbbbbbbbbbbbbbbbbbbbbb3cccbbbccc
    cccbbbbbbbbbbbb333bbbbbb3bbbbbcccbbbbbcccccbbbbbbbbbbbb333bbbbbb3bbbbbcccbbbbbcccccbbbbbbbbbbbb333bbbbbb3bbbbbcccbbbbbcccccbbbbbbbbbbbb333bbbbbb3bbbbbcccbbbbbcc
    cccbbbbbbbbbbbb333bbbbbbbbbbbbcccccccccccccbbbbbbbbbbbb333bbbbbbbbbbbbcccccccccccccbbbbbbbbbbbb333bbbbbbbbbbbbcccccccccccccbbbbbbbbbbbb333bbbbbbbbbbbbcccccccccc
    cbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccc
    bbbb3333bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb3333bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb3333bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb3333bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    bbb333333bbb33ddddddddddddddddd33bbbbbbbbbb333333bbb33ddddddddddddddddd33bbbbbbbbbb333333bbb33ddddddddddddddddd33bbbbbbbbbb333333bbb33ddddddddddddddddd33bbbbbbb
    bbb33333ddddddddddddddddddddddddddddd3bbbbb33333ddddddddddddddddddddddddddddd3bbbbb33333ddddddddddddddddddddddddddddd3bbbbb33333ddddddddddddddddddddddddddddd3bb
    dddddddddddddddddddddddddddddddd33333ddddddddddddddddddddddddddddddddddd33333ddddddddddddddddddddddddddddddddddd33333ddddddddddddddddddddddddddddddddddd33333ddd
    dddddddddddddd3333333333ddddddd33dddd33ddddddddddddddd3333333333ddddddd33dddd33ddddddddddddddd3333333333ddddddd33dddd33ddddddddddddddd3333333333ddddddd33dddd33d
    dddddddddddd333ddddddddd33dddddbbbbbbbbddddddddddddd333ddddddddd33dddddbbbbbbbbddddddddddddd333ddddddddd33dddddbbbbbbbbddddddddddddd333ddddddddd33dddddbbbbbbbbd
    ddddddddddd333d3bbbbbbbbd33dddddbbbbbbddddddddddddd333d3bbbbbbbbd33dddddbbbbbbddddddddddddd333d3bbbbbbbbd33dddddbbbbbbddddddddddddd333d3bbbbbbbbd33dddddbbbbbbdd
    ddddddddddd33bbbbbbbbbbbb33dddddddddddddddddddddddd33bbbbbbbbbbbb33dddddddddddddddddddddddd33bbbbbbbbbbbb33dddddddddddddddddddddddd33bbbbbbbbbbbb33ddddddddddddd
    ddddddddddddbbbbbbbbbbbbbbddddddddddddddddddddddddddbbbbbbbbbbbbbbddddddddddddddddddddddddddbbbbbbbbbbbbbbddddddddddddddddddddddddddbbbbbbbbbbbbbbdddddddddddddd
    ddddddddddddd3bbbbbbbbbb3dddddddddddddddddddddddddddd3bbbbbbbbbb3dddddddddddddddddddddddddddd3bbbbbbbbbb3dddddddddddddddddddddddddddd3bbbbbbbbbb3ddddddddddddddd
    d333333ddddddddd333333ddddddddddddddddddd333333ddddddddd333333ddddddddddddddddddd333333ddddddddd333333ddddddddddddddddddd333333ddddddddd333333dddddddddddddddddd
    333333333dddddddddddddddddddddddddddddd3333333333dddddddddddddddddddddddddddddd3333333333dddddddddddddddddddddddddddddd3333333333dddddddddddddddddddddddddddddd3
    33333333dddddddddddddddddddddddddddddddd33333333dddddddddddddddddddddddddddddddd33333333dddddddddddddddddddddddddddddddd33333333dddddddddddddddddddddddddddddddd
    dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
    dddddddddddddddddddddddddd3333333333333ddddddddddddddddddddddddddd3333333333333ddddddddddddddddddddddddddd3333333333333ddddddddddddddddddddddddddd3333333333333d
    33ddddddddddddddddddddd333dddddddddddd3333ddddddddddddddddddddd333dddddddddddd3333ddddddddddddddddddddd333dddddddddddd3333ddddddddddddddddddddd333dddddddddddd33
    d333ddddddddddddddddd333ddddddddddddddddd333ddddddddddddddddd333ddddddddddddddddd333ddddddddddddddddd333ddddddddddddddddd333ddddddddddddddddd333dddddddddddddddd
    ddd33ddddddddddddddd33dddd3bbbbbbbbbbb3dddd33ddddddddddddddd33dddd3bbbbbbbbbbb3dddd33ddddddddddddddd33dddd3bbbbbbbbbbb3dddd33ddddddddddddddd33dddd3bbbbbbbbbbb3d
    b3dd3ddddddddddddddd3dd3bbbbbbbbbbbbbbbbb3dd3ddddddddddddddd3dd3bbbbbbbbbbbbbbbbb3dd3ddddddddddddddd3dd3bbbbbbbbbbbbbbbbb3dd3ddddddddddddddd3dd3bbbbbbbbbbbbbbbb
    bb333ddddddddddddddd33bbbbbbbbbbbbbbbbbbbb333ddddddddddddddd33bbbbbbbbbbbbbbbbbbbb333ddddddddddddddd33bbbbbbbbbbbbbbbbbbbb333ddddddddddddddd33bbbbbbbbbbbbbbbbbb
    bbb3dddddddddddddddd3bbbbbbbbbbbbbbbbbbbbbb3dddddddddddddddd3bbbbbbbbbbbbbbbbbbbbbb3dddddddddddddddd3bbbbbbbbbbbbbbbbbbbbbb3dddddddddddddddd3bbbbbbbbbbbbbbbbbbb
    b3ddddddddddddddddddd3bbbbbbbbbbbbbbbbbbb3ddddddddddddddddddd3bbbbbbbbbbbbbbbbbbb3ddddddddddddddddddd3bbbbbbbbbbbbbbbbbbb3ddddddddddddddddddd3bbbbbbbbbbbbbbbbbb
    dddddddddddddddddddddddd3bbbbbbbbbbbbb33dddddddddddddddddddddddd3bbbbbbbbbbbbb33dddddddddddddddddddddddd3bbbbbbbbbbbbb33dddddddddddddddddddddddd3bbbbbbbbbbbbb33
    dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
    dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
    dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
    dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
    dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
    dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd
    dddddddddd3333333333333ddddddddddddddddddddddddddd3333333333333ddddddddddddddddddddddddddd3333333333333ddddddddddddddddddddddddddd3333333333333ddddddddddddddddd
    dddddd333333333333333333333ddddddddddddddddddd333333333333333333333ddddddddddddddddddd333333333333333333333ddddddddddddddddddd333333333333333333333ddddddddddddd
    dddd3333333333333333ddd3333333dddddddddddddd3333333333333333ddd3333333dddddddddddddd3333333333333333ddd3333333dddddddddddddd3333333333333333ddd3333333dddddddddd
    dd3333333333333333333dddddd333333ddddddddd3333333333333333333dddddd333333ddddddddd3333333333333333333dddddd333333ddddddddd3333333333333333333dddddd333333ddddddd
    3333333333333333333333ddddddddddddddd3333333333333333333333333ddddddddddddddd3333333333333333333333333ddddddddddddddd3333333333333333333333333ddddddddddddddd333
    33333333333333333333333333dddddddd33333333333333333333333333333333dddddddd33333333333333333333333333333333dddddddd33333333333333333333333333333333dddddddd333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    `)

// Dört oyuncu ve bir turda her masum rolünden bir tane.
enum Rol { Ebe, Zeka, Yakisikli, Kor }
const roller = [Rol.Ebe, Rol.Zeka, Rol.Yakisikli, Rol.Kor]
const adlar = ["EBE", "Süper Zeka", "Yakışıklı", "Kör EBE"]
const kiyafetler = ["Sade", "Bıyık", "Silindir", "Fes", "Atkılı bere", "Meyveli taç", "Kulaklık", "Dikenli saç", "Sakal"]
const renkler = [2, 8, 7, 4, 10, 12]
const secim = [0, 0, 0, 0]
const renk = [0, 0, 0, 0]
const hazir = [false, false, false, false]
const canli = [true, true, true, true]
const yerde = [false, false, false, false]
const eskiAlt = [0, 0, 0, 0]
const beden: Sprite[] = []
const sus: Sprite[] = []
const can: StatusBarSprite[] = []
const zemin = 118
const topHasari = 20
const temelVurusHasari = 20
const ezmeHasari = temelVurusHasari * 2
let oyun = false
let bitti = false
let ebe = 0
let zeka = 0
let korunSonu = 0
let korlestirmeHazirZamani = 0
let siradakiAtis = 0
let top: Sprite = null
let ebeX = 0
let ebeY = 0
let hareket = false

// Şeffaf kenarları ayıkla, özgün karakterin bütün renkli piksellerini koru.
function kirp(im: Image): Image {
    let sol = im.width, sag = -1, ust = im.height, alt = -1
    for (let x = 0; x < im.width; x++) {
        for (let y = 0; y < im.height; y++) {
            if (im.getPixel(x, y)) {
                sol = Math.min(sol, x)
                sag = Math.max(sag, x)
                ust = Math.min(ust, y)
                alt = Math.max(alt, y)
            }
        }
    }
    if (sag < sol) return im.clone()
    let k = image.create(sag - sol + 1, alt - ust + 1)
    k.drawTransparentImage(im, -sol, -ust)
    return k
}
const normalResim = kirp(vinvinGorseli)
const ebeResmi = kirp(img`
    ................
    ................
    ................
    ....aaaaaaa.....
    ...aaaaaaaaa....
    ..afaaaaaaafa...
    ..aafaaaaafaa...
    ..aaafaaafaaa...
    ..aaaafafaaaa...
    ..aafafafafaa...
    ..aaaafffaaaa...
    ..aaaaaaaaaaa...
    ...aaaaaaaaa....
    ....aaaaaaa.....
    ................
    ................
`)

function rolResmi(rol: Rol): Image {
    let baz = rol == Rol.Ebe ? ebeResmi : normalResim
    let w = baz.width, h = baz.height, orta = Math.idiv(w, 2)
    let ek = rol == Rol.Yakisikli ? Math.max(5, Math.idiv(h, 2)) : 0
    let resim = image.create(w, h + ek)
    resim.drawTransparentImage(baz, 0, 0)
    if (rol == Rol.Zeka) {
        let beyin = img`
            ..fffff..
            .f33333f.
            f3b33b33f
            f33bb3b3f
            .ffffff..
        `
        resim.drawTransparentImage(beyin, orta - 4, 0)
    } else if (rol == Rol.Yakisikli) {
        let sol = Math.max(1, Math.idiv(w, 3))
        for (let yon = -1; yon <= 1; yon += 2) {
            let x = yon == -1 ? sol : w - 1 - sol
            let ayak = x + yon
            resim.drawLine(x, h - 2, ayak, h + ek - 2, 15)
            resim.drawLine(x + 1, h - 2, ayak + 1, h + ek - 2, 5)
            resim.drawLine(ayak - 1, h + ek - 1, ayak + 2, h + ek - 1, 15)
        }
    } else if (rol == Rol.Kor) {
        let y = Math.idiv(h * 2, 5)
        resim.fillRect(1, y, w - 2, 3, 15)
        resim.drawLine(2, y + 1, w - 3, y + 1, 12)
    }
    return resim
}

// 2 aksesuarın değiştirilebilir rengidir. Sarı gövde ayrı kalır.
const aksesuar = [
    img`.`,
    img`
        .ff...ff.
        f22fff22f
        .fff.fff.
    `,
    img`
        ..fffff..
        ..f222f..
        ..f222f..
        ..fffff..
        fffffffff
    `,
    img`
        ...ffff..
        ..f2222f.
        .f22222f.
        fffffff1f
        .......1.
    `,
    img`
        ....11...
        ..f222f..
        .f22222f.
        f1111111f
        ......22.
        ......22.
    `,
    img`
        ....77...
        ..7.7.7..
        .227.444.
        .222.444.
        fffffffff
    `,
    img`
        ..fffff..
        .f.....f.
        f.......f
        22.....22
        22.....22
    `,
    img`
        .2..2..2.
        .f2.f2.f2
        ..ff2fff.
        ..ffffff.
    `,
    img`
        f.......f
        f2.....2f
        .ff222ff.
        ..fffff..
        ...fff...
    `
]

function aksesuarY(i: number): number {
    let tip = secim[i]
    let h = roller[i] == Rol.Ebe ? ebeResmi.height : normalResim.height
    if (tip == 1 || tip == 8) return beden[i].top + Math.idiv(h * 2, 3)
    if (tip == 6) return beden[i].top
    return beden[i].top - sus[i].height + 2
}
function susuTasi(i: number) {
    sus[i].x = beden[i].x
    sus[i].top = aksesuarY(i)
}
function giydir(i: number) {
    let im = aksesuar[secim[i]].clone()
    im.replace(2, renkler[renk[i]])
    sus[i].setImage(im)
    susuTasi(i)
}
for (let i = 3; i > 0; i--) {
    let j = randint(0, i)
    let gecici = roller[i]
    roller[i] = roller[j]
    roller[j] = gecici
}
for (let i = 0; i < 4; i++) {
    if (roller[i] == Rol.Ebe) ebe = i
    if (roller[i] == Rol.Zeka) zeka = i
    let oyuncu = sprites.create(rolResmi(roller[i]), SpriteKind.Player)
    beden.push(oyuncu)
    mp.setPlayerSprite(mp.getPlayerByIndex(i), oyuncu)
    oyuncu.setPosition(20 + i * 40, 55)
    let parca = sprites.create(image.create(1, 1), SpriteKind.Food)
    parca.setFlag(SpriteFlag.Ghost, true)
    parca.z = oyuncu.z + 1
    sus.push(parca)
    giydir(i)
    let bar = statusbars.create(20, 4, StatusBarKind.Health)
    bar.max = 100
    bar.value = 100
    bar.attachToSprite(oyuncu)
    bar.setFlag(SpriteFlag.Invisible, true)
    can.push(bar)
}
mp.setPlayerIndicatorsVisible(false)
npc.setStayInScreen(true)
npc.setFlag(SpriteFlag.Invisible, true)

function baslat() {
    oyun = true
    let katilanlar: number[] = []
    for (let i = 0; i < 4; i++) {
        canli[i] = hazir[i]
        if (hazir[i]) katilanlar.push(i)
    }
    if (!hazir[ebe]) {
        ebe = katilanlar[randint(0, katilanlar.length - 1)]
        roller[ebe] = Rol.Ebe
        beden[ebe].setImage(rolResmi(Rol.Ebe))
    }
    zeka = -1
    for (let i = 0; i < 4; i++) {
        let s = beden[i]
        if (!canli[i]) {
            can[i].destroy()
            sus[i].destroy()
            s.destroy()
            continue
        }
        if (roller[i] == Rol.Zeka) zeka = i
        s.x = 14 + i * 44
        s.bottom = zemin - (i + 1) * 10
        s.ay = roller[i] == Rol.Yakisikli ? 600 : 300
        eskiAlt[i] = s.bottom
        can[i].setFlag(SpriteFlag.Invisible, false)
        s.sayText("P" + (i + 1) + " " + adlar[roller[i]], 1500)
    }
    ebeX = beden[ebe].x
    ebeY = beden[ebe].y
    siradakiAtis = game.runtime() + 15000
    npc.setFlag(SpriteFlag.Invisible, false)
}
function oyuncuNo(p: mp.Player): number {
    return beden.indexOf(mp.getPlayerSprite(p))
}
function sec(i: number, degisim: number) {
    if (oyun || hazir[i]) return
    secim[i] = (secim[i] + kiyafetler.length + degisim) % kiyafetler.length
    giydir(i)
    beden[i].sayText(kiyafetler[secim[i]], 600)
}
mp.onButtonEvent(mp.MultiplayerButton.Left, ControllerButtonEvent.Pressed, function (p) { sec(oyuncuNo(p), -1) })
mp.onButtonEvent(mp.MultiplayerButton.Right, ControllerButtonEvent.Pressed, function (p) { sec(oyuncuNo(p), 1) })
mp.onButtonEvent(mp.MultiplayerButton.Up, ControllerButtonEvent.Pressed, function (p) {
    if (oyun || oyuncuNo(p) != 0) return
    hazir[0] = true
    baslat()
})
mp.onButtonEvent(mp.MultiplayerButton.B, ControllerButtonEvent.Pressed, function (p) {
    let i = oyuncuNo(p)
    if (oyun || hazir[i]) return
    renk[i] = (renk[i] + 1) % renkler.length
    giydir(i)
})
mp.onButtonEvent(mp.MultiplayerButton.A, ControllerButtonEvent.Pressed, function (p) {
    let i = oyuncuNo(p)
    if (!oyun) {
        hazir[i] = !hazir[i]
        if (hazir[0] && hazir[1] && hazir[2] && hazir[3]) baslat()
    } else if (!bitti && canli[i] && hazir[i] && yerde[i]) {
        zipla(i)
    }
})

function zipla(i: number) {
    yerde[i] = false
    beden[i].vy = roller[i] == Rol.Yakisikli ? -360 : -180
}

function hasar(i: number, miktar: number) {
    if (bitti || !canli[i]) return
    can[i].value = Math.max(0, can[i].value - miktar)
    if (can[i].value > 0) return
    canli[i] = false
    can[i].destroy()
    sus[i].destroy()
    beden[i].destroy()
    let kalan = 0
    for (let j = 0; j < 4; j++) if (canli[j] && j != ebe) kalan++
    if (i == ebe || kalan == 0) {
        bitti = true
        game.splash(i == ebe ? "Masumlar kazandı!" : "EBE kazandı!")
        game.reset()
    }
}
function elektrikAt(simdi: number) {
    let atan = beden[zeka], hedef = beden[ebe]
    let dx = hedef.x - atan.x, dy = hedef.y - atan.y
    let uzaklik = Math.max(1, Math.sqrt(dx * dx + dy * dy))
    top = sprites.create(img`
        ..99...
        .9669..
        961169.
        .96169.
        ..969..
        ...9...
    `, SpriteKind.Projectile)
    top.setPosition(atan.x, atan.y)
    top.setVelocity(dx * 135 / uzaklik, dy * 135 / uzaklik)
    siradakiAtis = simdi + 15000
}
game.onUpdateInterval(500, function () {
    if (!oyun || bitti) return
    npc.setVelocity(randint(-50, 50), randint(-50, 50))
    npc.sayText("Ihı", 400)
})
game.onUpdate(function () {
    if (!oyun || bitti) return
    let simdi = game.runtime()
    let e = beden[ebe]
    for (let i = 0; i < 4; i++) {
        if (!canli[i]) continue
        let s = beden[i]
        let p = mp.getPlayerByIndex(i)
        let yon = 0
        if (mp.isButtonPressed(p, mp.MultiplayerButton.Left)) yon--
        if (mp.isButtonPressed(p, mp.MultiplayerButton.Right)) yon++
        s.vx = yon * (roller[i] == Rol.Yakisikli ? 200 : 100)
        if (s.left < 0) s.left = 0
        if (s.right > 160) s.right = 160
        if (roller[i] != Rol.Yakisikli && s.top < 0) { s.top = 0; s.vy = Math.max(0, s.vy) }
        yerde[i] = s.bottom >= zemin && s.vy >= 0
        if (yerde[i]) { s.bottom = zemin; s.vy = 0 }
        susuTasi(i)
    }
    hareket = e.x != ebeX || e.y != ebeY
    ebeX = e.x
    ebeY = e.y

    // Temas sürüyorsa 15 saniye körlük ve 30 saniye beklemeden sonra tekrar tetiklenir.
    let korTemasi = false
    for (let i = 0; i < 4; i++) {
        if (canli[i] && roller[i] == Rol.Kor) korTemasi = beden[i].overlapsWith(e)
    }
    if (korTemasi && simdi >= korlestirmeHazirZamani) {
        korunSonu = simdi + 15000
        korlestirmeHazirZamani = korunSonu + 30000
    }

    for (let i = 0; i < 4; i++) {
        if (!canli[i] || i == ebe) continue
        let s = beden[i]
        let oncekiTepe = eskiAlt[ebe] - e.height
        if (roller[i] == Rol.Yakisikli && s.vy > 0 && eskiAlt[i] <= oncekiTepe + 1 &&
            s.bottom >= e.top && s.right > e.left && s.left < e.right) {
            s.bottom = e.top
            s.vy = -120
            yerde[i] = false
            hasar(ebe, ezmeHasari)
        } else if (s.overlapsWith(e)) {
            hasar(i, simdi < korunSonu ? 2 : 1)
        }
        if (bitti) return
    }
    for (let i = 0; i < 4; i++) if (canli[i]) eskiAlt[i] = beden[i].bottom
    if (top) {
        if (top.overlapsWith(e)) {
            top.destroy()
            top = null
            siradakiAtis = simdi
            hasar(ebe, topHasari)
        } else if (top.right < 0 || top.left > 160 || top.bottom < 0 || top.top > 120 || simdi >= siradakiAtis) {
            top.destroy()
            top = null
        }
    }
    if (!bitti && zeka >= 0 && canli[zeka] && !top && simdi >= siradakiAtis) elektrikAt(simdi)
})

function okCiz(ekran: Image, x: number, y: number) {
    let enYakin = -1, enKisa = 100000
    let e = beden[ebe]
    for (let i = 0; i < 4; i++) {
        if (!canli[i] || i == ebe) continue
        let dx = beden[i].x - e.x, dy = beden[i].y - e.y
        let kare = dx * dx + dy * dy
        if (kare < enKisa) { enKisa = kare; enYakin = i }
    }
    if (enYakin < 0) return
    if (enKisa == 0) { ekran.fillRect(x - 1, y - 1, 3, 3, 2); return }
    let uzunluk = Math.sqrt(enKisa)
    let ux = (beden[enYakin].x - e.x) / uzunluk, uy = (beden[enYakin].y - e.y) / uzunluk
    let tx = Math.round(x + ux * 10), ty = Math.round(y + uy * 10)
    ekran.drawLine(x, y, tx, ty, 2)
    for (let k = -1; k <= 1; k += 2) {
        ekran.drawLine(tx, ty, Math.round(tx - 4 * ux + k * 3 * uy), Math.round(ty - 4 * uy - k * 3 * ux), 2)
    }
}
scene.createRenderable(110, function (ekran: Image) {
    if (!oyun) {
        ekran.fillRect(0, 0, 160, 14, 15)
        ekran.printCenter("VINVIN | KOSTUM SEC", 3, 5)
        for (let i = 0; i < 4; i++) {
            ekran.print("P" + (i + 1), 14 + i * 40, 20, 1)
            if (hazir[i]) ekran.print("Hazir", 5 + i * 40, 76, 7)
        }
        ekran.fillRect(0, 90, 160, 30, 15)
        ekran.printCenter("Sol/sag: kostum   B: renk", 91, 1)
        ekran.printCenter("A: hazir", 101, 5)
        ekran.printCenter("P1 yukari: hemen baslat", 111, 1)
        return
    }
    if (bitti) return
    let simdi = game.runtime()
    let kalan = korunSonu - simdi
    if (kalan <= 0) {
        let bekleme = korlestirmeHazirZamani - simdi
        if (bekleme > 0) {
            ekran.fillRect(0, 0, 93, 11, 15)
            ekran.print("Korebe: " + Math.ceil(bekleme / 1000) + " sn", 2, 2, 5)
        }
        return
    }
    ekran.fill(15)
    ekran.fillRect(0, 0, 160, 12, 15)
    ekran.print("EBE P" + (ebe + 1) + " | " + Math.ceil(kalan / 1000) + " sn", 2, 2, 1)
    if (hareket) okCiz(ekran, Math.max(11, Math.min(148, beden[ebe].x)), Math.max(24, Math.min(108, beden[ebe].y)))
})

