const roleScopes = Object.freeze({
  SUPERADMIN: [
    "read:blogs",
    "write:blogs",
    "delete:blogs",
    "write:blogs:isApproved"
  ],
  ADMIN: [
    "read:blogs",
    "write:blogs",
    
  ],
  USER: [
    "read:blogs"
  ]
});
class Roles
{
    constructor()
    {
        this.roles = roleScopes;
    }
    getPermissionOf = (role) =>
    {
        return this.roles[role];
    }
}

export default new Roles();
