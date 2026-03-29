// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let array = [-32, -23, -45, -34, -11];

// function sum(arr) {
//   let summa = 0;
//   for (let i of arr) {
//     summa += i;
//   }
//   return summa;
// }
// // console.log(sum(arr));

// function juftlar(arr) {
//   let juft_sonlar = [];
//   for (let i of arr) {
//     if (i % 2 == 0) {
//       juft_sonlar.push(i);
//     }
//   }
//   return juft_sonlar;
// }
// // console.log(juftlar(arr));

// function find9(arr) {
//   for (let i of arr) {
//     if (i == 9) {
//       return i;
//     }
//   }
//   return undefined;
// }
// // console.log(find9(arr));

// function up2(arr) {
//   let arrNew = [];
//   for (let i of arr) {
//     arrNew.push(i + 2);
//   }
//   return arrNew;
// }
// // console.log(up2(arr));

// function is6(arr) {
//   for (let i of arr) {
//     if (i % 6 == 0) {
//       return true;
//     }
//   }
//   return false;
// }
// // console.log(is6(arr));

// function manfiyMi(arr) {
//   let isTrue = true;
//   for (let i of arr) {
//     if (i >= 0) {
//       isTrue = false;
//     }
//   }
//   if (isTrue) return true;
//   else return false;
// }
// // console.log(manfiyMi(array));

// let arr2 = [3, 1, 76, 23, 8, 2, 32, 9];
// function toOrder(arr) {
//   let newArr = [];
//   while (arr.length) {
//     let mini = arr[0];
//     for (let i of arr) {
//       if (i < mini) {
//         mini = i;
//       }
//     }
//     newArr.push(mini);
//     arr.splice(mini);
//   }
//   return newArr;
// }
// console.log(toOrder(arr2));

// UYGA VAZIFA
//40
// function uzunlik(str) {
//   return str.length;
// }
// console.log(uzunlik("salom"));
// ==============================

//41
// function bolinsin(x, y) {
//   if (y >= x) {
//     if (y % x == 0) return true;
//     else return false;
//   } else {
//     return "Birinchi son ikkinchi sondan kattaro";
//   }
// }

// console.log(bolinsin(5, 155));
// ==============================

//42
// function raqam(str) {
//   return Number(str);
// }
// console.log(raqam("453"));
// =============================

//43
// function tortYuzi(a, b) {
//   return a * b;
// }
// console.log(tortYuzi(4, 3));
// ==============================

//44
// function ismFam(ism, familiya) {
//   return ism + ", " + familiya;
// }
// console.log(ismFam("John", "Doe"));
// ===============================

//45
// function bug(str) {
//   if (str==true) {
//     return "sad days";
//   } else {
//     return "it's a good day";
//   }
// }
// console.log(bug(false));
// ==============================

//46
// function tushirMassiv(arr, tushirishSoni) {
//   if (Array.isArray(arr)) {
//     arr.splice(0, tushirishSoni);
//     return arr;
//   }
// }
// console.log(tushirMassiv([1, 2, 3], 1));
// ===================================

//47
// function ovozlar(ovozObj) {
//   return ovozObj["upvotes"] - ovozObj["downvotes"];
// }
// console.log(ovozlar({ upvotes: 20, downvotes: 3 }));
// ==============================

//48
// function negativ(son) {
//   return son * -1;
// }
// console.log(negativ(32));
// ==============================

//49
// function almash(arr) {
//   return arr.reverse();
// }
// console.log(almash([1, 2, 3, 4, 5, 6]));
// ===============================

//50
// function kinogaKirish(yosh, otaOna) {
//   return yosh >= 16 || otaOna;
// }
// console.log(kinogaKirish());
// ==========================

//51
// function oshir1ga(arr) {
//   let newArr = [];
//   arr.forEach((item) => {
//     newArr.push(item + 1);
//   });
//   return newArr;
// }
// console.log(oshir1ga([-1, -2, -3, -4]));
// =============================

//52
// function fullname(ism, familiya) {
//   return `${ism} ${familiya}`;
// }
// console.log(fullname("Shahribonu", "Marufova"));
// =============================

//53
// function turnary() {
//   var holatiYaxshimi = true;
//   var holati;
//   holatiYaxshimi ? (holati = "yaxshi") : (holati = "yaxshi emas");
// }
// ===================================

//54
// function sozUzunligi(str) {
//   if (str.length % 2 == 0) return true;
//   else return false;
// }
// console.log(sozUzunligi("apples"));
// ==================================

//55
// function daraja(x, y) {
//   return x ** y;
// }
// console.log(daraja(2, 3));
// ================================

//56
// function songiElement(arr) {
//   return arr[arr.length - 1];
// }
// console.log(songiElement(["somdkf", 123, "duck"]));
// ==================================

//57
// function kabisa(yil) {
//   if ((yil % 4 === 0 && yil % 100 !== 0) || yil % 400 === 0) {
//     return true;
//   } else return false;
// }
// console.log(kabisa(2020));
// =============================

//58
// function soz(word) {
//   let arr = word.split("");
//   return arr.slice(1).join("");
// }
// console.log(soz("apple"));
// =================================

//59
// function teskariBool(bool) {
//   if (bool==true) return false;
//   else return true;
// }
// console.log(teskariBool("false"));
// =====================================

//60
// function juftMiToqmi(son) {
//   if (typeof son == "number") {
//     if (son % 2 == 0) return "juft";
//     else return "toq";
//   }
// }
// console.log(juftMiToqmi(346));
// ================================

//61
// function qutilar(n) {
//   return n * n;
// }
// ==================

//62
// function arrayToString(arr) {
//   return arr.join('');
//========================

//63
// function birlash(arr1, arr2) {
//   return arr1.concat(arr2);
// }
//============================

//64
// function topIndex(arr, str) {
//   return arr.indexOf(str);
// }
// ============================

//65
// function arrElement(arr, index) {
//   let i = Math.floor(index);
//   return arr[i];
// }
// =============================

//66
// function namuna(arr) {
//   let sum = 0;

//   for (let num of arr) {
//     sum += num;
//   }

//   return sum;
// }
// ===========================

//67
// function sozSon(str) {
//   const map = {
//     "nol": 0,
//     "bir": 1,
//     "ikki": 2,
//     "uch": 3,
//     "to'rt": 4,
//     "besh": 5,
//     "olti": 6,
//     "yetti": 7,
//     "sakkiz": 8,
//     "to'qqiz": 9
//   };

//   return map[str];
// }
// ==============================

//68
// function bormi(arr, son) {
//   return arr.includes(son);
// }
// ==============================

//69
// function sonString(arr) {
//   return arr.map(item => String(item));
// }
// ===========================

//70
// function kubikchalar(n) {
//   return 6 * n * n;
// }
