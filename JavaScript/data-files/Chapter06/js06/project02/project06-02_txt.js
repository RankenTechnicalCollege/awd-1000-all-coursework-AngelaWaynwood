"use strict";
/*    JavaScript 7th Edition
      Chapter 6
      Project 06-02

      Project to turn a selection list into a selection of hypertext links
      Author: Layne Heim
      Date: 11/29/2026

      Filename: project06-02.js
*/

window.addEventListener("load", function() {
      const allSelect = document.querySelectorAll("form#govLinks select");
      for (let i = 0; i < allSelect.length; i++) {
            allSelect[i].onchange = function(evt) {
                  let linkURL = evt.target.value;
                  let newWin = window.open(linkURL);
            }
      }
})