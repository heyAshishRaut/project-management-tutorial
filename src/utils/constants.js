export const UserRoleEnum = {
    ADMIN: "admin",
    PROJECT_ADMIN: "projectAdmin",
    MEMBER: "member"
}

export const AvailableUserRole = Object.values(UserRoleEnum)

export const TaskStatusEnum = {
    TODO: "todo",
    IN_PROGRESS: "inProgress",
    DONE: "done"
}

export const AvailableTaskStatus = Object.values(TaskStatusEnum)