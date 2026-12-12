"use client";

import { authClient } from "@/lib/auth-client";
// import type {SyntheticEvent} from "react";

import {Envelope} from "@gravity-ui/icons";
import {
  Button,
  Form,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  useOverlayState,
} from "@heroui/react";

export function UpdateUserInfo() {
//   const state = useOverlayState();
//   const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     state.close();
//   };

const onSubmit =async(e) => {
    e.preventDefault()

    const name = e.target.name.value
    const image = e.target.image.value


    await authClient.updateUser({
        name,image
    })
}

  return (
    <Modal >
      <Button variant="secondary"> Update Profile</Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <Envelope className="size-5" />
              </Modal.Icon>
              <Modal.Heading>Update User</Modal.Heading>
              
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <Form onSubmit={onSubmit} className="flex flex-col gap-4" id="contact-form" >
                  <TextField className="w-full" name="name" type="text" variant="secondary">
                    <Label>Name</Label>
                    <Input placeholder="Enter your name" />
                  </TextField>
                  <TextField className="w-full" name="image" type="text" variant="secondary">
                    <Label>Image</Label>
                    <Input placeholder="Enter your image url" />
                  </TextField>

                  
                </Form>
              </Surface>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>
              <Button form="contact-form" type="submit" slot='close'>
                Save
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}