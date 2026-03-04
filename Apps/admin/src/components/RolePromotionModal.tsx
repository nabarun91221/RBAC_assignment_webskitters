"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
} from "@mui/material";

interface RolePromotionModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (role: "USER" | "ADMIN" | "SUPERADMIN") => void;
  currentRole: "USER" | "ADMIN" | "SUPERADMIN";
  userName?: string;
}

const roles = ["USER", "ADMIN", "SUPERADMIN"] as const;

export default function RolePromotionModal({
  open,
  onClose,
  onConfirm,
  currentRole,
  userName,
}: RolePromotionModalProps) {
  const [selectedRole, setSelectedRole] = useState(currentRole);

  useEffect(() => {
    setSelectedRole(currentRole);
  }, [currentRole]);

  const handleConfirm = () => {
    if (selectedRole !== currentRole) {
      onConfirm(selectedRole);
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Promote User Role</DialogTitle>

      <DialogContent>
        <Typography mb={2}>
          {userName
            ? `Change role for ${userName}`
            : "Change user role"}
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={2}>
          Current Role: <strong>{currentRole}</strong>
        </Typography>

        <FormControl fullWidth>
          <InputLabel>New Role</InputLabel>
          <Select
            value={selectedRole}
            label="New Role"
            onChange={(e) =>
              setSelectedRole(
                e.target.value as "USER" | "ADMIN" | "SUPERADMIN"
              )
            }
          >
            {roles.map((role) => (
              <MenuItem key={role} value={role}>
                {role}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>

        <Button
          onClick={handleConfirm}
          variant="contained"
          disabled={selectedRole === currentRole}
        >
          Promote
        </Button>
      </DialogActions>
    </Dialog>
  );
}