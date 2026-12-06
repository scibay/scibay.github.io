# Sigmoid function

$$\large
\begin{aligned}
σ(z)&=\frac1{1+e^{-z}}\\[1em]
&=\frac{e^z}{e^z+1}
\end{aligned}
$$

## Properties

$$\large
σ(-z)=1-σ(z)
$$

$$
σ'(z)=σ(z)\cdot(1-σ(z))
$$

<br>

![](1.svg)

## Sigmoid and Softmax connection

Sigmoid is simply Softmax restricted to the binary case.
