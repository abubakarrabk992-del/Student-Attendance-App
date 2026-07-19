import React, { createContext, useContext, useState } from "react";

type AttendanceContextType = {
  students: string[];
  registerStudent: (name: string) => void;
  attendanceRecords: Record<string, Record<string, string>>;
  saveAttendance: (date: string, record: Record<string, string>) => void;
};

const AttendanceContext = createContext<AttendanceContextType | undefined>(
  undefined,
);

export function AttendanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [students, setStudents] = useState<string[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<
    Record<string, Record<string, string>>
  >({});

  const registerStudent = (name: string) => {
    if (name.trim() && !students.includes(name.trim())) {
      setStudents([...students, name.trim()]);
    }
  };

  const saveAttendance = (date: string, record: Record<string, string>) => {
    setAttendanceRecords((prev) => ({ ...prev, [date]: record }));
  };

  return (
    <AttendanceContext.Provider
      value={{ students, registerStudent, attendanceRecords, saveAttendance }}
    >
      {children}
    </AttendanceContext.Provider>
  );
}

export function useAttendance() {
  const context = useContext(AttendanceContext);
  if (!context)
    throw new Error("useAttendance must be used within an AttendanceProvider");
  return context;
}
