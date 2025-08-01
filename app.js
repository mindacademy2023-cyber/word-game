// if, else -> nuhtsul shalgah / ih bnu? baga bnu? tentsuu shalgah 
// >, <, ==, >=, <=, !=
var nas = 19;
if(18>nas){
	console.log("Nasand hureegui");
}else{
	console.log("Nasand hursen");
}
// Барааны үнэ 50000-аас их байвал үнэтэй гэж гарж ирнэ 50000-аас бага байвал хямдхан гэж гарж ирэх код бичнэ үү

// 2 тооны их багыг олох код бичнэ үү
var too1=5, too2=5;
if(too1<too2){
	console.log(too2+" ih " + too1+" baga");
}else if(too1==too2){
	console.log("Tentsuu bna");
}else{
	console.log(too1+" ih"+ too2+" baga");
}
// Тоог эерэг эсвэл сөрөг эсэхийг олох код бичнэ үү
var too=-9;
if(too<0){
	console.log("surug too");
}else{
	console.log("eyreg too");
}
// Тоог тэгш эсвэл сондгой эсэхийг олох код бичнэ үү
var number = 8;
if(number%2==0){
	console.log("tegsh too");
}else{
	console.log("sondgoi too");
}
// && - AND - bas
// || - OR - esvel
var tsag=5;
if(tsag>=6 && tsag<=12){
	console.log("ugluunii mend")
}else if(tsag>12 && tsag<=18){
	console.log("udriin mend")
}else if(tsag>18 && tsag<=24){
	console.log("oroin mend")
}else if(tsag<0 || tsag>24){
	console.log("tiim tsag baihgui")
}
// 3 тооны их багыг олох код бичнэ үү
var a=5,b=9,c=7;
if(a>b && a>c){
	console.log("a too ih");
}
// Гараас дүн оруулахад тохирох үнэлгээг өгөх код бичнэ үү
// Жишээ нь - 100-90 хооронд байвал А, 80-70 В, 70-60 C, 
// 60-50 D, 50-0 F. Мөн 100-аас их 0-ээс бага тоо оруулвал буруу дүн оруулсан байна гэж гаргаж ирнэ үү

// alert prompt if else 
alert("Ta oid serlee");
alert("Gertee harih zam oloh ystoi");
alert("Tanii zamd salaa zam taarlaa");
var songolt = prompt("zuun/baruun");
if(songolt=="zuun"){
	alert("Baavgai taarlaa");
	var songolt2=prompt("zodoldoh/zugtah");
	if(songolt2=="zodoldoh"){
		alert("Ta zoduulad vhlee");
	}else if(songolt2=="zugtah"){
		alert("Ta gertee harij yallaa");
	}
}else if(songolt=="baruun"){
	alert("oid tuuruud vhlee");
}
