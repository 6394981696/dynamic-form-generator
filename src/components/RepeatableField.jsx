import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  IconButton,
  Flex,
  Text
} from "@chakra-ui/react";
import { AddIcon, DeleteIcon } from "@chakra-ui/icons";

const RepeatableField = ({ field, value = [], onChange }) => {
  const handleFieldChange = (index, name, val) => {
    const newData = [...value];
    newData[index] = { ...newData[index], [name]: val };
    onChange(newData);
  };

  const addItem = () => {
    onChange([...(value || []), {}]);
  };

  const removeItem = (index) => {
    const newData = [...value];
    newData.splice(index, 1);
    onChange(newData);
  };

  return (
    <Box mb={6}>
      <Text fontWeight="bold" fontSize="lg" mb={2}>
        {field.label}
      </Text>
      <VStack spacing={4} align="stretch">
        {(value || []).map((item, idx) => (
          <Box
            key={idx}
            borderWidth="1px"
            borderRadius="lg"
            p={4}
            bg="gray.50"
            boxShadow="sm"
          >
            <Flex justify="space-between" mb={2}>
              <Text fontWeight="semibold">Entry #{idx + 1}</Text>
              <IconButton
                icon={<DeleteIcon />}
                colorScheme="red"
                size="sm"
                onClick={() => removeItem(idx)}
                aria-label="Remove Entry"
              />
            </Flex>
            <VStack spacing={3}>
              {field.fields.map((subField) => (
                <FormControl key={subField.name}>
                  <FormLabel>{subField.label}</FormLabel>
                  <Input
                    type={subField.type || "text"}
                    value={item[subField.name] || ""}
                    onChange={(e) =>
                      handleFieldChange(idx, subField.name, e.target.value)
                    }
                    bg="white"
                    focusBorderColor="blue.400"
                  />
                </FormControl>
              ))}
            </VStack>
          </Box>
        ))}
      </VStack>

      <Button
        mt={4}
        leftIcon={<AddIcon />}
        colorScheme="blue"
        variant="solid"
        onClick={addItem}
      >
        Add {field.label}
      </Button>
    </Box>
  );
};

export default RepeatableField;
