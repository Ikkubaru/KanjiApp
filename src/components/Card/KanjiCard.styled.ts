import styled from 'styled-components';

export const Card = styled.div`
  width: 120px;
  height: 160px;
  perspective: 1000px;
  cursor: pointer;
`;

export const Inner = styled.div<{ $flipped: boolean }>`
  position: relative;
  width: 100%;
  height: 100%;
  font-size: 48px;
  transform-style: preserve-3d;
  transition: transform 0.6s;
  transform: ${({ $flipped }) =>
    $flipped ? 'rotateY(180deg)' : 'rotateY(0)'};
`;

export const Face = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: #3B9797;
`;

export const Back = styled(Face)`
  transform: rotateY(180deg);
  flex-direction: column;
  font-size: 20px;
`;