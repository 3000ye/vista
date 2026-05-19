import { Box, Flex, Icon, Text } from "@chakra-ui/react"
import { Collapsible } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { Link as RouterLink } from "@tanstack/react-router"
import { FiHome, FiSettings, FiUsers } from "react-icons/fi"
import type { IconType } from "react-icons/lib"
import { GrTest } from "react-icons/gr"
import { MdOutlineNewReleases } from "react-icons/md"

import type { UserPublic } from "@/client"

interface Item {
  icon: IconType
  title: string
  path: string
}

interface Group {
  icon: IconType
  items: Item[]
}

type Role = NonNullable<UserPublic["role"]>

// ===== 菜单项常量（复用，避免重复） =====
const HOME_ITEM: Item = { icon: FiHome, title: "Home", path: "/" }

const FOOT_ITEMS: Item[] = [
  { icon: FiSettings, title: "User Setting", path: "/settings" },
  { icon: MdOutlineNewReleases, title: "Releases", path: "/release" },
]

const TEST_ITEMS: Item[] = [
  { icon: GrTest, title: "Test", path: "/_test" },
]

const ADMIN_ITEMS: Item[] = [
  { icon: FiUsers, title: "User Manage", path: "/admin" },
]

// ===== 角色 -> 分组配置 =====
interface RoleConfig {
  showHome: boolean
  groups: Record<string, Group>
}

const ROLE_CONFIG: Record<Role, RoleConfig> = {
  admin: {
    showHome: true,
    groups: {
      Admin: { icon: FiUsers, items: ADMIN_ITEMS },
    },
  },
} as Record<Role, RoleConfig>

// ===== 可复用的渲染组件 =====
interface NavLinkProps {
  item: Item
  showIcon?: boolean
  px?: number
  py?: number
  onClose?: () => void
}

const NavLink = ({ item, showIcon = true, px = 4, py = 2, onClose }: NavLinkProps) => (
  <RouterLink to={item.path} onClick={onClose}>
    <Flex
      gap={4}
      px={px}
      py={py}
      _hover={{ background: "gray.subtle" }}
      alignItems="center"
      fontSize="sm"
    >
      {showIcon && <Icon as={item.icon} alignSelf="center" />}
      <Text ml={2}>{item.title}</Text>
    </Flex>
  </RouterLink>
)

interface SidebarItemsProps {
  onClose?: () => void
}

const SidebarItems = ({ onClose }: SidebarItemsProps) => {
  const queryClient = useQueryClient()
  const currentUser = queryClient.getQueryData<UserPublic>(["currentUser"])

  const role = currentUser?.role as Role | undefined
  const config = role ? ROLE_CONFIG[role] : undefined
  const groups = config?.groups ?? {}
  const showHome = config?.showHome ?? false

  return (
    <>
      <Text fontSize="xs" px={4} py={2} fontWeight="bold">
        Menu
      </Text>
      <Box>
        {/* Home：根据角色配置决定是否显示 */}
        {showHome && <NavLink item={HOME_ITEM} onClose={onClose} />}

        {/* 角色对应的分组菜单 */}
        {Object.entries(groups).map(([key, group]) => (
          <Collapsible.Root key={key}>
            <Collapsible.Trigger w="full">
              <Flex
                gap={4}
                px={4}
                py={2}
                _hover={{ background: "gray.subtle" }}
                alignItems="center"
                fontSize="sm"
              >
                <Icon as={group.icon} alignSelf="center" />
                <Text ml={2}>{key}</Text>
              </Flex>
            </Collapsible.Trigger>
            {group.items.map((item) => (
              <Collapsible.Content key={item.path}>
                <NavLink item={item} showIcon={false} px={16} py={1} onClose={onClose} />
              </Collapsible.Content>
            ))}
          </Collapsible.Root>
        ))}

        {/* UserSetting 和 Release，所有人可见 */}
        {FOOT_ITEMS.map((item) => (
          <NavLink key={item.title} item={item} onClose={onClose} />
        ))}

        {/* 测试页面，只有 admin 可见 */}
        {role === "admin" &&
          TEST_ITEMS.map((item) => (
            <NavLink key={item.title} item={item} onClose={onClose} />
          ))}
      </Box>
    </>
  )
}

export default SidebarItems