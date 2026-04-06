"use strict";
let nums = [1, 2, 3];
let user = ["Bindu", 30];
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["USER"] = 1] = "USER";
})(Role || (Role = {}));
let role = Role.ADMIN;
console.log(nums);
console.log(user);
console.log(role);
