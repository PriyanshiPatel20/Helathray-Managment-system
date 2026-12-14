const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const parseHolidayDate = (value) => {
  if (typeof value !== "string" || !DATE_RE.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
};

export const findOpdHolidayForDoctor = async (db, doctorId, date) => {
  const parsedDate = parseHolidayDate(typeof date === "string" ? date.slice(0, 10) : date?.toISOString?.().slice(0, 10));
  if (!parsedDate) return null;

  const doctor = await db.doctor.findUnique({
    where: { id: Number(doctorId) },
    select: {
      organizationId: true,
      orgMemberships: {
        where: { status: "APPROVED" },
        select: { organizationId: true, departmentId: true },
      },
    },
  });
  if (!doctor) return null;

  const organizationIds = [...new Set([
    ...(doctor.organizationId ? [doctor.organizationId] : []),
    ...(doctor.orgMemberships || []).map((membership) => membership.organizationId),
  ])];
  const departmentIds = [...new Set((doctor.orgMemberships || [])
    .map((membership) => membership.departmentId)
    .filter(Boolean))];

  const matches = await db.opdHoliday.findMany({
    where: {
      date: parsedDate,
      OR: [
        { scope: "DOCTOR", doctorId: Number(doctorId) },
        ...(departmentIds.length ? [{ scope: "DEPARTMENT", departmentId: { in: departmentIds } }] : []),
        ...(organizationIds.length ? [{ scope: "ORGANIZATION", organizationId: { in: organizationIds } }] : []),
      ],
    },
    include: {
      doctor: { select: { id: true, name: true } },
      department: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return matches.sort((a, b) => {
    const priority = (holiday) => holiday.doctorId ? 3 : holiday.departmentId ? 2 : 1;
    return priority(b) - priority(a);
  })[0] || null;
};

export const getHolidayPatientMessage = (holiday) => holiday?.message || "OPD is closed on this date. Appointments are unavailable.";
