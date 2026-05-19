import { Flex, Text } from "@chakra-ui/react"
import { Select } from "chakra-react-select"
import {
    PaginationItems,
    PaginationNextTrigger,
    PaginationPrevTrigger,
    PaginationRoot,
} from "../ui/pagination"
import { useState } from "react"

interface PaginationControlProps {
    count: number
    pageSize: number
    onPageChange: (page: number) => void
    onPageSizeChange?: (size: number) => void
}

export function PaginationControl({
    count,
    pageSize,
    onPageChange,
    onPageSizeChange,
}: PaginationControlProps) {
    const [localPageSize, setLocalPageSize] = useState(pageSize)

    const handlePageSizeChange = (option: { value: number; label: string } | null) => {
        if (!option) return
        const newSize = option.value
        setLocalPageSize(newSize)
        if (onPageSizeChange) {
            onPageSizeChange(newSize)
        }
        // 自动回到第一页
        onPageChange(1)
    }

    const options = [
        { value: 20, label: "20" },
        { value: 50, label: "50" },
        { value: 100, label: "100" },
    ]

    return (
        <Flex justifyContent="flex-end" alignItems="center" mt={4}>
          <PaginationRoot
              count={count}
              pageSize={localPageSize}
              onPageChange={({ page }) => onPageChange(page)}
          >
            <Flex align={"center"} gap={2}>
              <Text fontSize="md" fontWeight="bold" whiteSpace="nowrap">共计 {count} 条数据，每页显示</Text>
              <Select
                  options={options}
                  value={options.find((opt) => opt.value === localPageSize)}
                  onChange={handlePageSizeChange}
                  menuPlacement="auto"
              />
              <PaginationPrevTrigger />
              <PaginationItems />
              <PaginationNextTrigger />
            </Flex>
          </PaginationRoot>
        </Flex>
    )
}